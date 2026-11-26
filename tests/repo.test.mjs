import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

test('repository validator passes cleanly', () => {
  const out = execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'validate-repo.mjs')], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  assert.match(out, /All checks PASSED\./);
  assert.match(out, /Promoted skills checked\s*:\s*7/);
});

test('all 7 MVP skills exist flat under .agents/skills/ and setup-artcraft disables model invocation', () => {
  const skillsDir = path.join(ROOT, '.agents', 'skills');
  const entries = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

  assert.deepEqual(entries, [
    'deckcraft-author',
    'deckcraft-export',
    'deckcraft-visual-qa',
    'setup-artcraft',
    'wordcraft-author',
    'wordcraft-convert',
    'wordcraft-review',
  ]);

  const setupSkill = fs.readFileSync(path.join(skillsDir, 'setup-artcraft', 'SKILL.md'), 'utf8');
  assert.match(setupSkill, /disable-model-invocation:\s*true/);
});

test('.claude-plugin manifests match .agents/skills/* and point to IrsyadNafiA/craft-anything-agents', () => {
  const plugin = JSON.parse(
    fs.readFileSync(path.join(ROOT, '.claude-plugin', 'plugin.json'), 'utf8'),
  );
  const marketplace = JSON.parse(
    fs.readFileSync(path.join(ROOT, '.claude-plugin', 'marketplace.json'), 'utf8'),
  );

  assert.equal(plugin.name, 'craft-anything-skills');
  assert.equal(plugin.repository, 'https://github.com/IrsyadNafiA/craft-anything-agents');
  assert.equal(marketplace.name, 'craft-anything-agents');
  assert.equal(marketplace.plugins[0].name, 'craft-anything-skills');
  assert.deepEqual([...plugin.skills].sort(), [...marketplace.plugins[0].skills].sort());
});

test('bridge MCP template forbids sandbox root flags and uses --connect', () => {
  const raw = fs.readFileSync(
    path.join(ROOT, '.agents', 'mcp_config.bridge.example.json'),
    'utf8',
  );
  const parsed = JSON.parse(raw);

  assert.ok(parsed.mcpServers.wordcraft.args.includes('--connect'));
  assert.ok(parsed.mcpServers.deckcraft.args.includes('--connect'));
  assert.equal(raw.includes('--automation-read-root'), false);
  assert.equal(raw.includes('--automation-write-root'), false);
});

test('install.ps1 supports -DryRun without modifying target directory', { skip: process.platform !== 'win32' }, () => {
  const tmpTarget = fs.mkdtempSync(path.join(os.tmpdir(), 'craft-anything-dryrun-'));
  try {
    const out = execFileSync(
      'powershell',
      [
        '-NoProfile',
        '-ExecutionPolicy',
        'Bypass',
        '-File',
        path.join(ROOT, 'install.ps1'),
        '-Target',
        tmpTarget,
        '-DryRun',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.match(out, /\[DryRun\]/);
    assert.equal(fs.existsSync(path.join(tmpTarget, '.agents')), false);
  } finally {
    fs.rmSync(tmpTarget, { recursive: true, force: true });
  }
});
