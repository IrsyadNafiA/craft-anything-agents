import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { extractMermaidBlocks } from '../.agents/skills/mermaid-render/scripts/render-mermaid.mjs';
import {
  compareSemver,
  selectReleaseAsset,
} from '../.agents/skills/update-artcraft/scripts/update-artcraft.mjs';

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
const RENDER_MERMAID = path.join(
  ROOT,
  '.agents',
  'skills',
  'mermaid-render',
  'scripts',
  'render-mermaid.mjs',
);

function createMockCliFiles(dir, names) {
  fs.mkdirSync(dir, { recursive: true });
  for (const name of names) {
    fs.writeFileSync(path.join(dir, name), 'mock-binary', 'utf8');
  }
}

test('repository validator passes cleanly for all 19 skills', () => {
  const out = execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'validate-repo.mjs')], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  assert.match(out, /All checks PASSED\./);
  assert.match(out, /Promoted skills checked\s*:\s*19/);
  assert.match(out, /Workspace rules checked\s*:\s*4/);
});

test('all 19 skills exist flat under .agents/skills/ and user-invoked skills sync disable-model-invocation + openai.yaml', () => {
  const skillsDir = path.join(ROOT, '.agents', 'skills');
  const entries = fs
    .readdirSync(skillsDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();

  assert.deepEqual(entries, [
    'ask-craft',
    'caveman',
    'craft-template',
    'deckcraft-author',
    'deckcraft-export',
    'deckcraft-visual-qa',
    'draw',
    'grill-with-docs',
    'implement',
    'latex-posters',
    'mermaid-render',
    'retro',
    'setup-artcraft',
    'to-spec',
    'to-tickets',
    'update-artcraft',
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
    'update-artcraft',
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
  assert.equal(plugin.skills.length, 19);
  assert.deepEqual([...plugin.skills].sort(), [...marketplace.plugins[0].skills].sort());
});

test('README.md and docs/workflows.md include Mermaid flows, PNG previews, and Related & Credits', () => {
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
    'K-Dense-AI/scientific-agent-skills',
    'diegosouzapw/awesome-omni-skill',
  ]) {
    assert.ok(readme.includes(credit), `README.md missing credit for ${credit}`);
  }

  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const relPng of [
    'docs/assets/overview-flow.png',
    'docs/assets/workflow-01.png',
    'docs/assets/workflow-02.png',
    'docs/assets/workflow-03.png',
    'docs/assets/workflow-04.png',
  ]) {
    const full = path.join(ROOT, relPng);
    assert.equal(fs.existsSync(full), true, `Missing rendered flow PNG: ${relPng}`);
    const head = fs.readFileSync(full).subarray(0, 8);
    assert.equal(head.equals(pngMagic), true, `Invalid PNG header: ${relPng}`);
  }
});

test('craft-template ships all 7 starter blueprints under resources/ plus Laporan Kuliah assets', () => {
  const resDir = path.join(ROOT, '.agents', 'skills', 'craft-template', 'resources');
  const files = fs.readdirSync(resDir).sort();
  assert.deepEqual(files, [
    'academic-report.md',
    'business-proposal.md',
    'executive-deck.md',
    'laporan-kuliah.md',
    'poster-a3.md',
    'sop-runbook.md',
    'technical-spec.md',
  ]);

  const dotxPath = path.join(ROOT, '.agents', 'skills', 'craft-template', 'templates', 'Laporan Kuliah.dotx');
  assert.equal(fs.existsSync(dotxPath), true, 'Missing Laporan Kuliah.dotx template');
  assert.ok(fs.statSync(dotxPath).size > 0, 'Laporan Kuliah.dotx should be non-empty');

  const logoPath = path.join(ROOT, '.agents', 'skills', 'craft-template', 'assets', 'iteba-logo.png');
  assert.equal(fs.existsSync(logoPath), true, 'Missing iteba-logo.png asset');
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.equal(fs.readFileSync(logoPath).subarray(0, 8).equals(pngMagic), true, 'Invalid PNG header on iteba-logo.png');
});

test('latex-posters and draw skills ship expected assets, references, and preflight script', () => {
  const posterRoot = path.join(ROOT, '.agents', 'skills', 'latex-posters');
  const assets = fs.readdirSync(path.join(posterRoot, 'assets')).sort();
  assert.deepEqual(assets, [
    'baposter_template.tex',
    'beamerposter_template.tex',
    'poster_quality_checklist.md',
    'tikzposter_template.tex',
  ]);
  const refs = fs.readdirSync(path.join(posterRoot, 'references')).filter((f) => f.endsWith('.md'));
  assert.equal(refs.length, 9);
  const scripts = fs.readdirSync(path.join(posterRoot, 'scripts')).sort();
  assert.deepEqual(scripts, ['review_poster.sh']);

  const drawSkill = fs.readFileSync(path.join(ROOT, '.agents', 'skills', 'draw', 'SKILL.md'), 'utf8');
  assert.match(drawSkill, /^---\r?\nname:\s*draw\r?\n/);
  assert.ok(drawSkill.split(/\r?\n/).length <= 180, 'draw/SKILL.md should stay <= 180 lines');

  const posterSkill = fs.readFileSync(path.join(posterRoot, 'SKILL.md'), 'utf8');
  assert.match(posterSkill, /^---\r?\nname:\s*latex-posters\r?\n/);
  assert.ok(posterSkill.split(/\r?\n/).length <= 180, 'latex-posters/SKILL.md should stay <= 180 lines');
});

test('preflight-routing workspace rule covers all checkpoints, mcp_config.json, and non-MCP CLIs within size limit', () => {
  const rulePath = path.join(ROOT, '.agents', 'rules', 'preflight-routing.md');
  assert.equal(fs.existsSync(rulePath), true, 'Missing preflight-routing.md rule');
  const size = fs.statSync(rulePath).size;
  assert.ok(size > 0 && size <= 24_000, `preflight-routing.md size (${size}) must be within 24,000 bytes`);
  const content = fs.readFileSync(rulePath, 'utf8');
  for (const token of ['/grill-me', 'mcp_config.json', '/setup-artcraft', 'pdflatex', 'soffice']) {
    assert.ok(content.includes(token), `preflight-routing.md missing "${token}"`);
  }
});

test('render-mermaid.mjs extracts blocks, defaults to #FFFFFF, and respects --offline', () => {
  const blocks = extractMermaidBlocks(fs.readFileSync(path.join(ROOT, 'docs', 'workflows.md'), 'utf8'));
  assert.equal(blocks.length, 4);

  const dryOut = execFileSync(
    process.execPath,
    [
      RENDER_MERMAID,
      '--from-markdown',
      path.join(ROOT, 'README.md'),
      '--out-dir',
      os.tmpdir(),
      '--prefix',
      'overview-flow',
      '--dry-run',
    ],
    { cwd: ROOT, encoding: 'utf8' },
  );
  assert.match(dryOut, /\[dry-run\] bg=#FFFFFF -> .*overview-flow\.png/);

  const offlineErr = spawnSync(
    process.execPath,
    [
      RENDER_MERMAID,
      '--from-markdown',
      path.join(ROOT, 'README.md'),
      '--out-dir',
      os.tmpdir(),
      '--engine',
      'mermaid-ink',
      '--offline',
    ],
    { cwd: ROOT, encoding: 'utf8' },
  );
  assert.notEqual(offlineErr.status, 0);
  assert.match(offlineErr.stderr, /--offline/);
});

test('update-artcraft.mjs semver comparison and release asset selection match storytold assets', () => {
  assert.equal(compareSemver('v0.20.0', '0.19.1') > 0, true);
  assert.equal(compareSemver('0.19.1', '0.19.1'), 0);

  const sampleAssets = [
    { name: 'wordcraft-0.19.1-windows-x64-portable.zip' },
    { name: 'wordcraft-cli-0.19.1-macos-universal.zip' },
    { name: 'wordcraft-0.19.1-linux-x86_64.tar.gz' },
  ];
  assert.equal(
    selectReleaseAsset(sampleAssets, 'wordcraft', 'win32', 'x64')?.name,
    'wordcraft-0.19.1-windows-x64-portable.zip',
  );
  assert.equal(
    selectReleaseAsset(sampleAssets, 'wordcraft', 'darwin', 'arm64')?.name,
    'wordcraft-cli-0.19.1-macos-universal.zip',
  );
  assert.equal(
    selectReleaseAsset(sampleAssets, 'wordcraft', 'linux', 'x64')?.name,
    'wordcraft-0.19.1-linux-x86_64.tar.gz',
  );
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
