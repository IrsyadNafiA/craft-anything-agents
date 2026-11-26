#!/usr/bin/env node
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const APPS = {
  wordcraft: { repo: 'storytold/wordcraft', binBase: 'wordcraft-cli' },
  deckcraft: { repo: 'storytold/deckcraft', binBase: 'deckcraft-cli' },
};

function printHelp() {
  console.log(`Usage: node update-artcraft.mjs [options]

Check or update wordcraft-cli / deckcraft-cli from GitHub Releases and check
craft-anything-agents skill repository status.

Options:
  --check-only             Check versions without modifying binaries (default)
  --apply                  Download, verify SHA-256, backup (.old), and update CLIs
  --app <name>             wordcraft | deckcraft | all (default: all)
  --config <path>          MCP config path to inspect (default: ~/.gemini/config/mcp_config.json)
  --wordcraft-bin <path>   Explicit path to wordcraft-cli executable
  --deckcraft-bin <path>   Explicit path to deckcraft-cli executable
  --check-skills           Also check local git/skills status for craft-anything-agents
  --json                   Emit machine-readable JSON summary
  -h, --help               Show this help message
`);
}

export function parseSemver(raw) {
  const m = String(raw || '').match(/(\d+)\.(\d+)\.(\d+)/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

export function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa || !pb) return 0;
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  return 0;
}

export function selectReleaseAsset(assets, app, platform = process.platform, arch = process.arch) {
  const names = assets.map((a) => (typeof a === 'string' ? a : a.name));
  const patterns = [];

  if (platform === 'win32') {
    if (arch === 'arm64') patterns.push(new RegExp(`^${app}-.*-windows-arm64-portable\\.zip$`, 'i'));
    patterns.push(new RegExp(`^${app}-.*-windows-x64-portable\\.zip$`, 'i'));
  } else if (platform === 'darwin') {
    patterns.push(new RegExp(`^${app}-cli-.*-macos-universal\\.zip$`, 'i'));
  } else {
    if (arch === 'arm64') patterns.push(new RegExp(`^${app}-.*-linux-aarch64\\.tar\\.gz$`, 'i'));
    patterns.push(new RegExp(`^${app}-.*-linux-x86_64\\.tar\\.gz$`, 'i'));
  }

  for (const re of patterns) {
    const match = assets.find((a) => re.test(typeof a === 'string' ? a : a.name));
    if (match) return match;
  }
  return null;
}

function parseArgs(argv) {
  const opts = {
    apply: false,
    app: 'all',
    config: path.join(os.homedir(), '.gemini', 'config', 'mcp_config.json'),
    wordcraftBin: null,
    deckcraftBin: null,
    checkSkills: false,
    json: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) throw new Error(`Missing value for ${arg}`);
      return argv[++i];
    };
    switch (arg) {
      case '-h':
      case '--help':
        opts.help = true;
        break;
      case '--check-only':
        opts.apply = false;
        break;
      case '--apply':
        opts.apply = true;
        break;
      case '--app':
        opts.app = next();
        break;
      case '--config':
        opts.config = next();
        break;
      case '--wordcraft-bin':
        opts.wordcraftBin = next();
        break;
      case '--deckcraft-bin':
        opts.deckcraftBin = next();
        break;
      case '--check-skills':
        opts.checkSkills = true;
        break;
      case '--json':
        opts.json = true;
        break;
      default:
        throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

function resolveBinFromConfigAndPath(app, explicit, configPath) {
  if (explicit) return isFile(path.resolve(explicit)) ? path.resolve(explicit) : null;

  if (fs.existsSync(configPath)) {
    try {
      const cfg = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      const cmd = cfg?.mcpServers?.[app]?.command;
      if (cmd && isFile(cmd)) return path.resolve(cmd);
    } catch {
      // Ignore malformed optional config here; report below if unfound
    }
  }

  const exeName = process.platform === 'win32' ? `${APPS[app].binBase}.exe` : APPS[app].binBase;
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    if (!dir) continue;
    const candidate = path.join(dir.trim(), exeName);
    if (isFile(candidate)) return path.resolve(candidate);
  }
  return null;
}

function getLocalVersion(binPath) {
  try {
    const out = execFileSync(binPath, ['--version'], { encoding: 'utf8', timeout: 8000 }).trim();
    const parsed = parseSemver(out);
    return parsed ? parsed.join('.') : out;
  } catch {
    return null;
  }
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'craft-anything-agents-updater', Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  return res.json();
}

async function downloadFile(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': 'craft-anything-agents-updater' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return buf;
}

function findBinaryRecursive(dir, targetNames) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isFile() && targetNames.includes(entry.name.toLowerCase())) {
      return full;
    }
  }
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const hit = findBinaryRecursive(path.join(dir, entry.name), targetNames);
      if (hit) return hit;
    }
  }
  return null;
}

async function processApp(app, opts) {
  const binPath = resolveBinFromConfigAndPath(
    app,
    app === 'wordcraft' ? opts.wordcraftBin : opts.deckcraftBin,
    opts.config,
  );
  const localVersion = binPath ? getLocalVersion(binPath) : null;
  const release = await fetchJson(`https://api.github.com/repos/${APPS[app].repo}/releases/latest`);
  const latestTag = release.tag_name || '';
  const latestVersion = parseSemver(latestTag)?.join('.') || latestTag;
  const asset = selectReleaseAsset(release.assets || [], app);

  const needsUpdate = !localVersion || compareSemver(latestVersion, localVersion) > 0;
  const status = {
    app,
    binPath,
    localVersion,
    latestVersion,
    asset: asset ? asset.name : null,
    needsUpdate,
    updated: false,
    backupPath: null,
  };

  if (opts.apply && needsUpdate) {
    if (!binPath) {
      throw new Error(`Cannot --apply ${app}: existing binary not found. Run /setup-artcraft first or pass --${app}-bin.`);
    }
    if (!asset) {
      throw new Error(`No compatible release archive found for ${app} on ${process.platform}/${process.arch}`);
    }
    const workDir = fs.mkdtempSync(path.join(os.tmpdir(), `artcraft-update-${app}-`));
    try {
      const archivePath = path.join(workDir, asset.name);
      const buf = await downloadFile(asset.browser_download_url, archivePath);

      const sumsAsset = (release.assets || []).find((a) => a.name === 'SHA256SUMS.txt');
      if (sumsAsset) {
        const sumsRes = await fetch(sumsAsset.browser_download_url);
        if (sumsRes.ok) {
          const sumsText = await sumsRes.text();
          const line = sumsText.split(/\r?\n/).find((l) => l.trim().endsWith(asset.name));
          if (line) {
            const expectedHash = line.trim().split(/\s+/)[0].toLowerCase();
            const actualHash = crypto.createHash('sha256').update(buf).digest('hex').toLowerCase();
            if (expectedHash !== actualHash) {
              throw new Error(`SHA-256 mismatch for ${asset.name}: expected ${expectedHash}, got ${actualHash}`);
            }
          }
        }
      }

      const extractDir = path.join(workDir, 'extracted');
      fs.mkdirSync(extractDir, { recursive: true });
      if (asset.name.endsWith('.zip')) {
        if (process.platform === 'win32') {
          execFileSync(
            'powershell',
            ['-NoProfile', '-Command', `Expand-Archive -Path '${archivePath}' -DestinationPath '${extractDir}' -Force`],
            { stdio: 'pipe' },
          );
        } else {
          execFileSync('unzip', ['-q', archivePath, '-d', extractDir], { stdio: 'pipe' });
        }
      } else {
        execFileSync('tar', ['-xzf', archivePath, '-C', extractDir], { stdio: 'pipe' });
      }

      const newBin = findBinaryRecursive(extractDir, [`${APPS[app].binBase}.exe`, APPS[app].binBase]);
      if (!newBin) {
        throw new Error(`Extracted archive ${asset.name} did not contain ${APPS[app].binBase}`);
      }

      const backupPath = `${binPath}.old`;
      fs.copyFileSync(binPath, backupPath);
      fs.copyFileSync(newBin, binPath);
      if (process.platform !== 'win32') fs.chmodSync(binPath, 0o755);

      status.backupPath = backupPath;
      status.updated = true;
      status.localVersion = getLocalVersion(binPath);
      status.needsUpdate = compareSemver(latestVersion, status.localVersion) > 0;
    } finally {
      fs.rmSync(workDir, { recursive: true, force: true });
    }
  }

  return status;
}

function checkSkillsRepoStatus() {
  try {
    const branch = execFileSync('git', ['rev-parse', '--abbrev-ref', 'HEAD'], { encoding: 'utf8' }).trim();
    const head = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
    return { gitRepo: true, branch, head, updateCmd: 'git pull --ff-only' };
  } catch {
    return {
      gitRepo: false,
      updateCmd: 'npx skills add IrsyadNafiA/craft-anything-agents --all',
    };
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  const targets = opts.app === 'all' ? ['wordcraft', 'deckcraft'] : [opts.app];
  for (const t of targets) {
    if (!APPS[t]) throw new Error(`Invalid --app "${t}". Use wordcraft, deckcraft, or all.`);
  }

  const results = [];
  for (const app of targets) {
    results.push(await processApp(app, opts));
  }
  const skillsInfo = opts.checkSkills ? checkSkillsRepoStatus() : null;

  if (opts.json) {
    console.log(JSON.stringify({ mode: opts.apply ? 'apply' : 'check-only', results, skills: skillsInfo }, null, 2));
    return;
  }

  console.log(`ArtCraft Updater (${opts.apply ? 'APPLY' : 'CHECK-ONLY'})`);
  for (const r of results) {
    const state = r.updated
      ? `UPDATED -> ${r.localVersion} (backup: ${r.backupPath})`
      : r.needsUpdate
        ? `UPDATE AVAILABLE (${r.localVersion || 'missing'} -> ${r.latestVersion}, asset: ${r.asset || 'n/a'})`
        : `UP TO DATE (${r.localVersion})`;
    console.log(`- ${r.app}: ${state}${r.binPath ? ` [${r.binPath}]` : ''}`);
  }
  if (skillsInfo) {
    console.log(
      skillsInfo.gitRepo
        ? `- skills repo: branch=${skillsInfo.branch} @ ${skillsInfo.head} (update via: ${skillsInfo.updateCmd})`
        : `- skills repo: installed copy (update via: ${skillsInfo.updateCmd})`,
    );
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
}
