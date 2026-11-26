#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const MAX_SCAN_DEPTH = 3;
const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.hg',
  '.svn',
  'debug',
  'incremental',
  'deps',
  'build',
  'dist',
  '__pycache__',
  '.venv',
]);

function printHelp() {
  console.log(`Usage: node configure-mcp.mjs [options]

Auto-discover wordcraft-cli and deckcraft-cli from a user-provided ArtCraft path
and safely merge MCP server entries into the target agent configuration.

Options:
  --artcraft-path <path>      ArtCraft root folder or binary path (repeatable)
  --wordcraft-bin <path>      Explicit path to wordcraft-cli executable
  --deckcraft-bin <path>      Explicit path to deckcraft-cli executable
  --mode <headless|bridge>    MCP mode (default: headless)
  --harness <name>            antigravity (default) | claude-code | claude-desktop | cursor
  --config <path>             Custom MCP JSON config path (overrides --harness)
  --read-root <dir>           Headless --automation-read-root (default: cwd)
  --write-root <dir>          Headless --automation-write-root (default: <cwd>/out)
  --author <name>             WordCraft --author attribution (default: "AI Agent")
  --wordcraft-connect <addr>  Bridge address for WordCraft (default: 127.0.0.1:7980)
  --deckcraft-connect <addr>  Bridge address for DeckCraft (default: 127.0.0.1:7990)
  --no-path-fallback          Skip scanning PATH entries when locating binaries
  --dry-run                   Preview config changes without writing files
  -h, --help                  Show this help message
`);
}

function parseArgs(argv) {
  const opts = {
    artcraftPaths: [],
    wordcraftBin: null,
    deckcraftBin: null,
    mode: 'headless',
    harness: 'antigravity',
    config: null,
    readRoot: null,
    writeRoot: null,
    author: 'AI Agent',
    wordcraftConnect: '127.0.0.1:7980',
    deckcraftConnect: '127.0.0.1:7990',
    pathFallback: true,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      if (i + 1 >= argv.length) {
        throw new Error(`Missing value for ${arg}`);
      }
      return argv[++i];
    };

    switch (arg) {
      case '-h':
      case '--help':
        opts.help = true;
        break;
      case '--artcraft-path':
        opts.artcraftPaths.push(next());
        break;
      case '--wordcraft-bin':
        opts.wordcraftBin = next();
        break;
      case '--deckcraft-bin':
        opts.deckcraftBin = next();
        break;
      case '--mode':
        opts.mode = next();
        break;
      case '--harness':
        opts.harness = next();
        break;
      case '--config':
        opts.config = next();
        break;
      case '--read-root':
        opts.readRoot = next();
        break;
      case '--write-root':
        opts.writeRoot = next();
        break;
      case '--author':
        opts.author = next();
        break;
      case '--wordcraft-connect':
        opts.wordcraftConnect = next();
        break;
      case '--deckcraft-connect':
        opts.deckcraftConnect = next();
        break;
      case '--no-path-fallback':
        opts.pathFallback = false;
        break;
      case '--dry-run':
        opts.dryRun = true;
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

function isDir(p) {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function candidateNames(baseName) {
  return process.platform === 'win32'
    ? [`${baseName}.exe`, baseName]
    : [baseName, `${baseName}.exe`];
}

function classifyBinaryFile(filePath) {
  const lower = path.basename(filePath).toLowerCase();
  if (lower === 'wordcraft-cli.exe' || lower === 'wordcraft-cli') return 'wordcraft';
  if (lower === 'deckcraft-cli.exe' || lower === 'deckcraft-cli') return 'deckcraft';
  return null;
}

function findInDirFast(rootDir, found) {
  const fastSubdirs = [
    '.',
    'bin',
    path.join('target', 'release'),
    'wordcraft',
    'deckcraft',
    path.join('wordcraft', 'target', 'release'),
    path.join('deckcraft', 'target', 'release'),
  ];

  for (const sub of fastSubdirs) {
    const dir = path.join(rootDir, sub);
    if (!isDir(dir)) continue;
    for (const key of ['wordcraft', 'deckcraft']) {
      if (found[key]) continue;
      const base = key === 'wordcraft' ? 'wordcraft-cli' : 'deckcraft-cli';
      for (const name of candidateNames(base)) {
        const candidate = path.join(dir, name);
        if (isFile(candidate)) {
          found[key] = path.resolve(candidate);
          break;
        }
      }
    }
    if (found.wordcraft && found.deckcraft) return;
  }
}

function scanBounded(rootDir, found) {
  const queue = [{ dir: rootDir, depth: 0 }];
  while (queue.length > 0 && !(found.wordcraft && found.deckcraft)) {
    const { dir, depth } = queue.shift();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }

    for (const entry of entries) {
      if (entry.isFile()) {
        const full = path.join(dir, entry.name);
        const kind = classifyBinaryFile(full);
        if (kind && !found[kind]) {
          found[kind] = path.resolve(full);
        }
      }
    }
    if (found.wordcraft && found.deckcraft) return;

    if (depth < MAX_SCAN_DEPTH) {
      for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        if (SKIP_DIRS.has(entry.name.toLowerCase())) continue;
        queue.push({ dir: path.join(dir, entry.name), depth: depth + 1 });
      }
    }
  }
}

function findOnPath(found) {
  const envPath = process.env.PATH || '';
  for (const rawDir of envPath.split(path.delimiter)) {
    const dir = rawDir.trim();
    if (!dir || !isDir(dir)) continue;
    for (const key of ['wordcraft', 'deckcraft']) {
      if (found[key]) continue;
      const base = key === 'wordcraft' ? 'wordcraft-cli' : 'deckcraft-cli';
      for (const name of candidateNames(base)) {
        const candidate = path.join(dir, name);
        if (isFile(candidate)) {
          found[key] = path.resolve(candidate);
          break;
        }
      }
    }
    if (found.wordcraft && found.deckcraft) return;
  }
}

function resolveHarnessConfigPath(harness, customConfig) {
  if (customConfig) return path.resolve(customConfig);
  const home = os.homedir();
  switch (harness) {
    case 'antigravity':
      return path.join(home, '.gemini', 'config', 'mcp_config.json');
    case 'claude-code':
      return path.resolve('.mcp.json');
    case 'claude-desktop':
      if (process.platform === 'win32') {
        const appData = process.env.APPDATA || path.join(home, 'AppData', 'Roaming');
        return path.join(appData, 'Claude', 'claude_desktop_config.json');
      }
      if (process.platform === 'darwin') {
        return path.join(home, 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json');
      }
      return path.join(home, '.config', 'Claude', 'claude_desktop_config.json');
    case 'cursor':
      return path.resolve('.cursor', 'mcp.json');
    default:
      throw new Error(
        `Unsupported --harness "${harness}". Use antigravity, claude-code, claude-desktop, or cursor.`,
      );
  }
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }

  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  if (opts.mode !== 'headless' && opts.mode !== 'bridge') {
    console.error(`Error: Invalid --mode "${opts.mode}". Expected "headless" or "bridge".`);
    process.exit(1);
  }

  if (opts.mode === 'bridge' && (opts.readRoot !== null || opts.writeRoot !== null)) {
    console.error(
      'Error: Never combine --mode bridge (--connect) with --read-root or --write-root. Bridged desktop sessions reject sandbox root flags.',
    );
    process.exit(1);
  }

  const found = {
    wordcraft: null,
    deckcraft: null,
  };

  if (opts.wordcraftBin) {
    const resolved = path.resolve(opts.wordcraftBin);
    if (!isFile(resolved)) {
      console.error(`Error: --wordcraft-bin does not exist: ${resolved}`);
      process.exit(1);
    }
    found.wordcraft = resolved;
  }

  if (opts.deckcraftBin) {
    const resolved = path.resolve(opts.deckcraftBin);
    if (!isFile(resolved)) {
      console.error(`Error: --deckcraft-bin does not exist: ${resolved}`);
      process.exit(1);
    }
    found.deckcraft = resolved;
  }

  for (const rawPath of opts.artcraftPaths) {
    const resolved = path.resolve(rawPath);
    if (!fs.existsSync(resolved)) {
      console.error(`Error: --artcraft-path does not exist: ${resolved}`);
      process.exit(1);
    }
    if (isFile(resolved)) {
      const kind = classifyBinaryFile(resolved);
      if (!kind) {
        console.error(
          `Error: File is neither wordcraft-cli nor deckcraft-cli: ${resolved}`,
        );
        process.exit(1);
      }
      if (!found[kind]) found[kind] = resolved;
    } else if (isDir(resolved)) {
      findInDirFast(resolved, found);
      if (!(found.wordcraft && found.deckcraft)) {
        scanBounded(resolved, found);
      }
    }
  }

  if (opts.pathFallback && !(found.wordcraft && found.deckcraft)) {
    findOnPath(found);
  }

  if (!found.wordcraft && !found.deckcraft) {
    console.error(
      'Error: Neither wordcraft-cli nor deckcraft-cli was found. Verify the ArtCraft path or install via storytold/craft-launcher / cargo build --release.',
    );
    process.exit(1);
  }

  const configPath = resolveHarnessConfigPath(opts.harness, opts.config);
  const readRoot = path.resolve(opts.readRoot || process.cwd());
  const writeRoot = path.resolve(opts.writeRoot || path.join(process.cwd(), 'out'));

  const newServers = {};
  if (found.wordcraft) {
    newServers.wordcraft =
      opts.mode === 'headless'
        ? {
            command: found.wordcraft,
            args: [
              'mcp',
              '--author',
              opts.author,
              '--automation-read-root',
              readRoot,
              '--automation-write-root',
              writeRoot,
            ],
          }
        : {
            command: found.wordcraft,
            args: ['mcp', '--author', opts.author, '--connect', opts.wordcraftConnect],
          };
  }

  if (found.deckcraft) {
    newServers.deckcraft =
      opts.mode === 'headless'
        ? {
            command: found.deckcraft,
            args: [
              'mcp',
              '--automation-read-root',
              readRoot,
              '--automation-write-root',
              writeRoot,
            ],
          }
        : {
            command: found.deckcraft,
            args: ['mcp', '--connect', opts.deckcraftConnect],
          };
  }

  let existingConfig = {};
  const configExisted = fs.existsSync(configPath);
  if (configExisted) {
    const raw = fs.readFileSync(configPath, 'utf8');
    if (raw.trim() !== '') {
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new Error('Root JSON value must be an object');
        }
        existingConfig = parsed;
      } catch (err) {
        console.error(`Error: Existing config at ${configPath} is not valid JSON (${err.message}). Aborting without changes.`);
        process.exit(1);
      }
    }
  }

  const existingServers =
    existingConfig.mcpServers &&
    typeof existingConfig.mcpServers === 'object' &&
    !Array.isArray(existingConfig.mcpServers)
      ? existingConfig.mcpServers
      : {};

  const merged = {
    ...existingConfig,
    mcpServers: {
      ...existingServers,
      ...newServers,
    },
  };

  let backupPath = null;
  if (!opts.dryRun) {
    if (opts.mode === 'headless') {
      fs.mkdirSync(readRoot, { recursive: true });
      fs.mkdirSync(writeRoot, { recursive: true });
    }
    fs.mkdirSync(path.dirname(configPath), { recursive: true });
    if (configExisted) {
      backupPath = `${configPath}.bak`;
      fs.copyFileSync(configPath, backupPath);
    }
    fs.writeFileSync(configPath, `${JSON.stringify(merged, null, 2)}\n`, 'utf8');
  }

  const missing = [];
  if (!found.wordcraft) missing.push('wordcraft-cli');
  if (!found.deckcraft) missing.push('deckcraft-cli');

  console.log(`ArtCraft MCP Configurator (${opts.dryRun ? 'DRY RUN' : 'APPLIED'})`);
  console.log(`Mode       : ${opts.mode}`);
  console.log(`Config     : ${configPath}`);
  if (backupPath) console.log(`Backup     : ${backupPath}`);
  if (opts.mode === 'headless') {
    console.log(`Roots      : read=${readRoot} | write=${writeRoot} | author="${opts.author}"`);
  } else {
    console.log(`Bridge     : wordcraft=${opts.wordcraftConnect} | deckcraft=${opts.deckcraftConnect}`);
  }
  if (found.wordcraft) console.log(`wordcraft  : ${found.wordcraft}`);
  if (found.deckcraft) console.log(`deckcraft  : ${found.deckcraft}`);
  if (missing.length > 0) console.log(`Missing    : ${missing.join(', ')} (skipped)`);
  console.log('Reload/restart your AI agent harness to activate updated MCP servers.');
}

main();
