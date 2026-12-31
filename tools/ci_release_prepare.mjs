#!/usr/bin/env node
// Prepares SemVer bump + changelog entry from commits since the last release commit,
// BEFORE the test suite runs. Nothing is pushed here; the workflow pushes only when tests pass.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const bump = args.find((a) => ['patch', 'minor', 'major', 'none'].includes(a)) || 'patch';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function git(...gargs) {
  return execFileSync('git', gargs, { cwd: root, encoding: 'utf8' }).trim();
}

const before = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'version.json'), 'utf8')).version;
let next = before;
let changes = [];

if (bump !== 'none') {
  let base = '';
  try {
    base = git('log', '-n', '1', '--format=%H', '--grep=^chore(release):');
  } catch {
    base = '';
  }
  let subjects = [];
  try {
    const range = base ? `${base}..HEAD` : 'HEAD';
    const raw = git('log', '--pretty=format:%s', '--no-merges', '-n', '40', range);
    subjects = raw.split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('chore(release):'));
  } catch {
    subjects = [];
  }
  for (const s of subjects) {
    const clean = s.replace(/^\w+(\([^)]*\))?!?:\s*/, '').replace(/\s*\[skip ci\]\s*/gi, '').trim();
    const text = clean || s;
    if (text && !changes.includes(text)) changes.push(text);
    if (changes.length >= 8) break;
  }
  if (!changes.length) changes.push('Automatischer Build und Testlauf aus der GitHub Action.');

  const bumpArgs = [path.join(root, 'tools', 'bump_version.mjs'), bump, ...changes];
  if (dryRun) {
    const out = execFileSync('node', [...bumpArgs, '--dry-run'], { cwd: root, encoding: 'utf8' });
    next = JSON.parse(out).next;
  } else {
    execFileSync('node', bumpArgs, { cwd: root, stdio: 'inherit' });
    next = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'version.json'), 'utf8')).version;
  }
}

if (!dryRun && bump !== 'none') {
  git('config', 'user.name', process.env.GIT_AUTHOR_NAME || 'github-actions[bot]');
  git('config', 'user.email', process.env.GIT_AUTHOR_EMAIL || 'github-actions[bot]@users.noreply.github.com');
  git('add', 'package.json', 'src/data/version.json');
  git('commit', '-m', `chore(release): v${next} [skip ci]`);
}

const result = { version: next, before, bumped: bump !== 'none' && !dryRun, bump, changes };
if (process.env.GITHUB_OUTPUT && !dryRun) fs.appendFileSync(process.env.GITHUB_OUTPUT, `version=${next}\nbumped=${result.bumped}\n`);
console.log(JSON.stringify(result, null, 2));
