#!/usr/bin/env node
// Semantic version bump + changelog entry, keeping package.json and src/data/version.json in sync.
// Usage:
//   node tools/bump_version.mjs <patch|minor|major|X.Y.Z> "Änderung 1" "Änderung 2" ...
//   node tools/bump_version.mjs patch --dry-run "Änderung 1"
// Env optional: VERSION_TITLE="Kurztitel" (defaults to first change)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const versionFile = path.join(root, 'src', 'data', 'version.json');
const pkgFile = path.join(root, 'package.json');

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const cleanArgs = args.filter((a) => a !== '--dry-run');
const kind = cleanArgs[0];
const notes = cleanArgs.slice(1).map((s) => s.trim()).filter(Boolean);

const vj = JSON.parse(fs.readFileSync(versionFile, 'utf8'));
const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));

function parseSemver(v) {
  const m = /^(\d+)\.(\d+)\.(\d+)$/.exec(String(v).trim());
  if (!m) throw new Error(`Ungültiges SemVer-Format: ${v} (erwartet MAJOR.MINOR.PATCH)`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function compareSemver(a, b) {
  const pa = parseSemver(a), pb = parseSemver(b);
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] - pb[i];
  return 0;
}

function nextVersion(current, kindOrExact) {
  const [maj, min, pat] = parseSemver(current);
  if (kindOrExact === 'patch') return `${maj}.${min}.${pat + 1}`;
  if (kindOrExact === 'minor') return `${maj}.${min + 1}.0`;
  if (kindOrExact === 'major') return `${maj + 1}.0.0`;
  parseSemver(kindOrExact);
  if (compareSemver(kindOrExact, current) <= 0) {
    throw new Error(`Neue Version ${kindOrExact} muss größer als ${current} sein.`);
  }
  return kindOrExact;
}

if (!kind) {
  console.error('Fehlt die Art des Updates: patch | minor | major | X.Y.Z');
  process.exit(1);
}
if (!notes.length) {
  console.error('Bitte mindestens einen Änderungstext übergeben: npm run version:bump -- patch "Beschreibung der Änderung"');
  process.exit(1);
}

const current = vj.version;
if (pkg.version !== current) {
  console.error(`Versionskonflikt zwischen version.json (${current}) und package.json (${pkg.version}). Bitte erst angleichen.`);
  process.exit(1);
}
if (vj.history.some((h) => h.version !== current && compareSemver(h.version, current) >= 0)) {
  console.error('History ist nicht abwärts sortiert oder enthält neuere Version als current.');
  process.exit(1);
}

const next = nextVersion(current, kind);
const today = new Date().toISOString().slice(0, 10);
const title = (process.env.VERSION_TITLE || notes[0]).slice(0, 90);

const nextData = {
  version: next,
  history: [{ version: next, date: today, title, changes: notes }, ...vj.history],
};

const nextPkg = { ...pkg, version: next };

if (dryRun) {
  console.log(JSON.stringify({ dryRun: true, previous: current, next, entry: nextData.history[0] }, null, 2));
  process.exit(0);
}

fs.writeFileSync(versionFile, JSON.stringify(nextData, null, 2) + '\n', 'utf8');
fs.writeFileSync(pkgFile, JSON.stringify(nextPkg, null, 2) + '\n', 'utf8');
console.log(`Version angehoben: ${current} -> ${next} (${nextData.history[0].changes.length} Änderungspunkte). Build nicht vergessen!`);
