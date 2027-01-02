#!/usr/bin/env python3
"""Generate German co-driver sprite audio (voice_de.m4a + voiceDeSprite.json) via macOS `say`.

Produces one German slice per stem of public/assets/audio/audio.json voice map, trimmed of
leading/trailing silence, encoded to AAC 48 kHz mono .m4a so Ju can play it on the voiceIn
radio bus exactly like the English original sprite.
"""
import json
import math
import re
import subprocess
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
BUILD = ROOT / 'artifacts' / 'de_voice_build'
BUILD.mkdir(parents=True, exist_ok=True)

VOICE = 'Yannick (Enhanced)'
RATE = 192
SR = 48000
NUM_WORDS = {'1': 'eins', '2': 'zwei', '3': 'drei', '4': 'vier', '5': 'fünf', '6': 'sechs'}


def polish_de(s: str) -> str:
    s = re.sub(r'\b(\d+)\s+Meter\b', r'\1', s)
    s = re.sub(r'\b(links|rechts|zu)\s+([1-6])\b', lambda m: m.group(1) + ' ' + NUM_WORDS[m.group(2)], s)
    return s.strip()


def load_de_phrases(stems):
    bundle = BUILD / 'i18n_node.cjs'
    subprocess.run([
        str(ROOT / 'node_modules/.bin/esbuild'), str(ROOT / 'src/ui/i18nVoice.ts'),
        '--bundle', '--platform=node', '--format=cjs', f'--outfile={bundle}',
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    js = """
const { translateCall } = require(process.argv[1]);
const stems = JSON.parse(process.argv[2]);
const out = {};
for (const s of stems) out[s] = translateCall(s, 'de');
console.log(JSON.stringify(out));
"""
    r = subprocess.run(['node', '-e', js, str(bundle), json.dumps(stems)], capture_output=True, text=True, check=True)
    raw = json.loads(r.stdout)
    out = {}
    for k, v in raw.items():
        de = polish_de(v)
        out[k] = de or k
    # Explicit friendly clear specials for kids/rally radio
    specials = {
        'go': 'Los geht es!',
        'caution': 'Vorsicht!',
        'doublecaution': 'Achtung, doppelte Vorsicht!',
        'triplecaution': 'Achtung, dreifache Vorsicht!',
        'brake': 'Bremsen!',
    }
    for k, v in specials.items():
        if k in out:
            out[k] = v
    return out


def to_pcm48(path: Path):
    r = subprocess.run([
        'ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-',
    ], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.int16).astype(np.float32)


def trim_silence(pcm: np.ndarray):
    if len(pcm) < SR // 10:
        return pcm
    win = int(SR * 0.005)  # 5 ms windows
    n = len(pcm) // win
    blocks = pcm[:n * win].reshape(n, win)
    rms = np.sqrt(np.mean(blocks * blocks, axis=1) + 1.0)
    peak = float(np.max(np.abs(pcm)))
    thr = max(90.0, peak * 0.035)
    active = np.where(rms > thr)[0]
    if not len(active):
        return pcm
    i0 = max(0, active[0] * win - int(0.018 * SR))
    i1 = min(len(pcm), (active[-1] + 1) * win + int(0.05 * SR))
    seg = pcm[i0:i1].copy()
    # 8ms fade in/out to avoid click on playback
    f = int(0.008 * SR)
    if len(seg) > 2 * f:
        seg[:f] *= np.linspace(0, 1, f)
        seg[-f:] *= np.linspace(1, 0, f)
    return seg


def main():
    audio_index = json.loads((ROOT / 'public/assets/audio/audio.json').read_text())['voice']
    stems = sorted(set(k.split('~')[0] for k in audio_index.keys()))
    phrases = load_de_phrases(stems)
    print(f'Generating {len(stems)} German voice stems with {VOICE} at rate {RATE}...', flush=True)

    parts = []
    index = {}
    cursor_sec = 0.05
    gap_samples = int(0.045 * SR)

    for i, stem in enumerate(stems):
        txt = phrases[stem]
        aiff = BUILD / f'stem_{i:03d}.aiff'
        r = subprocess.run(['say', '-v', VOICE, '-r', str(RATE), '-o', str(aiff), txt], capture_output=True, text=True, timeout=25)
        if r.returncode != 0:
            raise RuntimeError(f'say failed for {stem}: {r.stderr[:200]}')
        pcm = trim_silence(to_pcm48(aiff))
        # Normalize gently per stem toward peak 0.82 so loud/quiet synth variations are consistent
        pk = float(np.max(np.abs(pcm))) or 1.0
        pcm = pcm * min(1.6, 0.82 * 32767.0 / pk)
        dur = len(pcm) / SR
        index[stem] = [round(cursor_sec, 5), round(dur, 5)]
        parts.append(pcm)
        parts.append(np.zeros(gap_samples, dtype=np.float32))
        cursor_sec += dur + gap_samples / SR
        if (i + 1) % 40 == 0:
            print(f'  {i + 1}/{len(stems)} stems...', flush=True)

    total = int(cursor_sec * SR) + SR // 4
    mix = np.zeros(total, dtype=np.float32)
    pos = int(0.05 * SR)
    for i, stem in enumerate(stems):
        seg = parts[i * 2].astype(np.float32)
        s0 = int(round(index[stem][0] * SR))
        assert abs(s0 - pos) <= 2, (stem, s0, pos)
        mix[s0:s0 + len(seg)] += seg
        pos = s0 + len(seg) + gap_samples

    mix_i16 = np.clip(np.round(mix), -32768, 32767).astype(np.int16)
    wav_path = BUILD / 'voice_de.wav'
    with wave.open(str(wav_path), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(mix_i16.tobytes())

    out_m4a = ROOT / 'public/assets/audio/voice_de.m4a'
    subprocess.run([
        'ffmpeg', '-v', 'error', '-y', '-i', str(wav_path),
        '-c:a', 'aac', '-b:a', '96k', '-ar', str(SR), '-ac', '1', '-movflags', '+faststart', str(out_m4a),
    ], check=True)

    out_json = ROOT / 'src/data/voiceDeSprite.json'
    out_json.write_text(json.dumps(index, ensure_ascii=False, separators=(',', ':')) + '\n')

    # Verify AAC duration matches sprite coverage
    pr = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out_m4a)], capture_output=True, text=True, check=True)
    file_dur = float(pr.stdout.strip())
    last_end = max(v[0] + v[1] for v in index.values())
    assert file_dur >= last_end - 0.01, (file_dur, last_end)
    assert out_m4a.stat().st_size > 100000
    print(f'DONE: {len(index)} stems, m4a size {out_m4a.stat().st_size} bytes, file duration {file_dur:.2f}s, last slice end {last_end:.2f}s', flush=True)


if __name__ == '__main__':
    main()
