import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CONFIGURE_MCP = path.join(
  ROOT,
  '.agents',
  'skills',
  'setup-artcraft',
  'scripts',
  'configure-mcp.mjs',
);

function createMockCliFiles(dir, names) {
  fs.mkdirSync(dir, { recursive: true });
  for (const name of names) {
    fs.writeFileSync(path.join(dir, name), 'mock-binary', 'utf8');
  }
}

test('repository validator passes cleanly for all 14 skills', () => {
  const out = execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'validate-repo.mjs')], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  assert.match(out, /All checks PASSED\./);
  assert.match(out, /Promoted skills checked\s*:\s*14/);
});

test('all 14 skills exist flat under .agents/skills/ and user-invoked skills sync disable-model-invocation + openai.yaml', () => {
  const skillsDir = path.join(ROOT, '.agents', 'skills');
  const entries = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

  assert.deepEqual(entries, [
    'ask-craft',
    'caveman',
    'deckcraft-author',
    'deckcraft-export',
    'deckcraft-visual-qa',
    'grill-with-docs',
    'implement',
    'retro',
    'setup-artcraft',
    'to-spec',
    'to-tickets',
    'wordcraft-author',
    'wordcraft-convert',
    'wordcraft-review',
  ]);

  const userInvoked = new Set([
    'ask-craft',
    'caveman',
    'grill-with-docs',
    'implement',
    'retro',
    'setup-artcraft',
    'to-spec',
    'to-tickets',
  ]);

  for (const skill of entries) {
    const skillMd = fs.readFileSync(path.join(skillsDir, skill, 'SKILL.md'), 'utf8');
    const openaiYaml = fs.readFileSync(
      path.join(skillsDir, skill, 'agents', 'openai.yaml'),
      'utf8',
    );
    if (userInvoked.has(skill)) {
      assert.match(skillMd, /disable-model-invocation:\s*true/, `${skill} missing disable-model-invocation`);
      assert.match(openaiYaml, /allow_implicit_invocation:\s*false/, `${skill} missing allow_implicit_invocation: false`);
    } else {
      assert.equal(/disable-model-invocation:\s*true/.test(skillMd), false, `${skill} should remain model-invoked`);
      assert.equal(/allow_implicit_invocation:\s*false/.test(openaiYaml), false, `${skill} should allow implicit invocation`);
    }
  }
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
  assert.equal(plugin.skills.length, 14);
  assert.deepEqual([...plugin.skills].sort(), [...marketplace.plugins[0].skills].sort());
});

test('README.md and docs/workflows.md include Mermaid flows and Related & Credits attributions', () => {
  const readme = fs.readFileSync(path.join(ROOT, 'README.md'), 'utf8');
  const workflows = fs.readFileSync(path.join(ROOT, 'docs', 'workflows.md'), 'utf8');

  assert.match(readme, /```mermaid/);
  assert.match(workflows, /```mermaid/);
  assert.match(readme, /## Related & Credits/);
  for (const credit of [
    'storytold/wordcraft',
    'storytold/deckcraft',
    'mattpocock/skills',
    'rafaelghif/antigravity-agents-core',
    'midasmatterhorn/artcraft-skills',
    'JuliusBrussee/caveman',
  ]) {
    assert.ok(readme.includes(credit), `README.md missing credit for ${credit}`);
  }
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

test('configure-mcp.mjs auto-discovers binaries, backs up existing config, and merges safely', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'craft-mcp-merge-'));
  try {
    const artcraftRoot = path.join(tmp, 'ArtCraft');
    const binDir = path.join(artcraftRoot, 'bin');
    createMockCliFiles(binDir, ['wordcraft-cli.exe', 'wordcraft-cli', 'deckcraft-cli.exe', 'deckcraft-cli']);

    const configPath = path.join(tmp, 'mcp_config.json');
    const initial = {
      theme: 'keep-me',
      mcpServers: {
        existing: { command: 'demo-mcp', args: ['serve'] },
      },
    };
    fs.writeFileSync(configPath, JSON.stringify(initial, null, 2), 'utf8');

    const readRoot = path.join(tmp, 'in');
    const writeRoot = path.join(tmp, 'out');
    const out = execFileSync(
      process.execPath,
      [
        CONFIGURE_MCP,
        '--artcraft-path',
        artcraftRoot,
        '--config',
        configPath,
        '--read-root',
        readRoot,
        '--write-root',
        writeRoot,
        '--author',
        'Reviewer Bot',
        '--no-path-fallback',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );

    assert.match(out, /ArtCraft MCP Configurator \(APPLIED\)/);
    assert.equal(fs.existsSync(`${configPath}.bak`), true);
    assert.deepEqual(JSON.parse(fs.readFileSync(`${configPath}.bak`, 'utf8')), initial);

    const updated = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.equal(updated.theme, 'keep-me');
    assert.deepEqual(updated.mcpServers.existing, initial.mcpServers.existing);
    assert.ok(updated.mcpServers.wordcraft.command.startsWith(binDir));
    assert.deepEqual(updated.mcpServers.wordcraft.args, [
      'mcp',
      '--author',
      'Reviewer Bot',
      '--automation-read-root',
      path.resolve(readRoot),
      '--automation-write-root',
      path.resolve(writeRoot),
    ]);
    assert.ok(updated.mcpServers.deckcraft.command.startsWith(binDir));
    assert.deepEqual(updated.mcpServers.deckcraft.args, [
      'mcp',
      '--automation-read-root',
      path.resolve(readRoot),
      '--automation-write-root',
      path.resolve(writeRoot),
    ]);
    assert.equal(fs.existsSync(readRoot), true);
    assert.equal(fs.existsSync(writeRoot), true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('configure-mcp.mjs supports partial discovery when only one CLI is installed', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'craft-mcp-partial-'));
  try {
    const artcraftRoot = path.join(tmp, 'WordOnly');
    createMockCliFiles(path.join(artcraftRoot, 'nested'), ['wordcraft-cli.exe', 'wordcraft-cli']);
    const configPath = path.join(tmp, 'mcp_config.json');

    const out = execFileSync(
      process.execPath,
      [
        CONFIGURE_MCP,
        '--artcraft-path',
        artcraftRoot,
        '--config',
        configPath,
        '--read-root',
        tmp,
        '--write-root',
        path.join(tmp, 'out'),
        '--no-path-fallback',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );

    assert.match(out, /Missing\s*:\s*deckcraft-cli/);
    const updated = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    assert.ok(updated.mcpServers.wordcraft);
    assert.equal(updated.mcpServers.deckcraft, undefined);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('configure-mcp.mjs enforces bridge safety and rejects mixing --mode bridge with sandbox roots', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'craft-mcp-bridge-'));
  try {
    const artcraftRoot = path.join(tmp, 'ArtCraft');
    createMockCliFiles(artcraftRoot, ['wordcraft-cli.exe', 'wordcraft-cli', 'deckcraft-cli.exe', 'deckcraft-cli']);
    const configPath = path.join(tmp, 'mcp_config.json');

    execFileSync(
      process.execPath,
      [
        CONFIGURE_MCP,
        '--artcraft-path',
        artcraftRoot,
        '--config',
        configPath,
        '--mode',
        'bridge',
        '--no-path-fallback',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );

    const raw = fs.readFileSync(configPath, 'utf8');
    const updated = JSON.parse(raw);
    assert.ok(updated.mcpServers.wordcraft.args.includes('--connect'));
    assert.ok(updated.mcpServers.deckcraft.args.includes('--connect'));
    assert.equal(raw.includes('--automation-read-root'), false);
    assert.equal(raw.includes('--automation-write-root'), false);

    const conflict = spawnSync(
      process.execPath,
      [
        CONFIGURE_MCP,
        '--artcraft-path',
        artcraftRoot,
        '--config',
        configPath,
        '--mode',
        'bridge',
        '--read-root',
        tmp,
        '--no-path-fallback',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.notEqual(conflict.status, 0);
    assert.match(conflict.stderr, /Never combine --mode bridge/);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('configure-mcp.mjs supports --dry-run and fails cleanly when no binaries are found', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'craft-mcp-dry-'));
  try {
    const artcraftRoot = path.join(tmp, 'ArtCraft');
    createMockCliFiles(artcraftRoot, ['deckcraft-cli.exe', 'deckcraft-cli']);
    const configPath = path.join(tmp, 'mcp_config.json');

    const dryOut = execFileSync(
      process.execPath,
      [
        CONFIGURE_MCP,
        '--artcraft-path',
        artcraftRoot,
        '--config',
        configPath,
        '--dry-run',
        '--no-path-fallback',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.match(dryOut, /DRY RUN/);
    assert.equal(fs.existsSync(configPath), false);

    const emptyDir = path.join(tmp, 'Empty');
    fs.mkdirSync(emptyDir, { recursive: true });
    const missing = spawnSync(
      process.execPath,
      [
        CONFIGURE_MCP,
        '--artcraft-path',
        emptyDir,
        '--config',
        configPath,
        '--no-path-fallback',
      ],
      { cwd: ROOT, encoding: 'utf8' },
    );
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /Neither wordcraft-cli nor deckcraft-cli was found/);
    assert.equal(fs.existsSync(configPath), false);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
