#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function printHelp() {
  console.log(`Usage: node render-mermaid.mjs [options]

Render Mermaid diagrams (.mmd or fenced blocks in .md) to high-DPI PNG images
with a pure white (#FFFFFF) background by default.

Options:
  --input <file.mmd>        Render a single Mermaid source file
  --output <file.png>       Target PNG path for --input
  --from-markdown <file.md> Extract and render all \`\`\`mermaid blocks from Markdown
  --out-dir <dir>           Output directory for --from-markdown (default: ./out)
  --prefix <name>           Filename prefix for --from-markdown (default: diagram)
  --bg <hex>                Hex background without # (default: FFFFFF)
  --scale <n>               Render scale factor (default: 2)
  --engine <mode>           auto (default) | mmdc | mermaid-ink
  --offline                 Forbid network calls to mermaid.ink (local mmdc only)
  --dry-run                 Parse and preview output targets without rendering
  -h, --help                Show this help message
`);
}

function parseArgs(argv) {
  const opts = {
    input: null,
    output: null,
    fromMarkdown: null,
    outDir: 'out',
    prefix: 'diagram',
    bg: 'FFFFFF',
    scale: '2',
    engine: 'auto',
    offline: false,
    dryRun: false,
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
      case '--input':
        opts.input = next();
        break;
      case '--output':
        opts.output = next();
        break;
      case '--from-markdown':
        opts.fromMarkdown = next();
        break;
      case '--out-dir':
        opts.outDir = next();
        break;
      case '--prefix':
        opts.prefix = next();
        break;
      case '--bg':
        opts.bg = next().replace(/^#/, '');
        break;
      case '--scale':
        opts.scale = next();
        break;
      case '--engine':
        opts.engine = next();
        break;
      case '--offline':
        opts.offline = true;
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

export function extractMermaidBlocks(markdown) {
  const blocks = [];
  const re = /```mermaid\r?\n([\s\S]*?)```/g;
  for (const m of markdown.matchAll(re)) {
    const code = m[1].trim();
    if (code) blocks.push(code);
  }
  return blocks;
}

function findLocalMmdc() {
  const names = process.platform === 'win32' ? ['mmdc.cmd', 'mmdc.exe', 'mmdc'] : ['mmdc'];
  for (const dir of (process.env.PATH || '').split(path.delimiter)) {
    if (!dir) continue;
    for (const name of names) {
      const full = path.join(dir.trim(), name);
      try {
        if (fs.statSync(full).isFile()) return full;
      } catch {
        // continue
      }
    }
  }
  return null;
}

function renderViaMmdc(mmdcPath, code, outPath, bgHex, scale) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-render-'));
  try {
    const inFile = path.join(tmpDir, 'diagram.mmd');
    fs.writeFileSync(inFile, `${code}\n`, 'utf8');
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    execFileSync(
      mmdcPath,
      ['-i', inFile, '-o', outPath, '-b', `#${bgHex}`, '-s', String(scale)],
      { stdio: 'pipe', shell: process.platform === 'win32' },
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function renderViaMermaidInk(code, outPath, bgHex) {
  const payload = JSON.stringify({
    code,
    mermaid: { theme: 'default' },
  });
  const encoded = Buffer.from(payload, 'utf8').toString('base64url');
  const url = `https://mermaid.ink/img/${encoded}?type=png&bgColor=${encodeURIComponent(`!${bgHex}`)}&theme=default`;

  let res = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    res = await fetch(url, { headers: { 'User-Agent': 'craft-anything-agents-mermaid' } });
    if (res.status !== 503) break;
    await new Promise((r) => setTimeout(r, 1200));
  }
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`mermaid.ink returned HTTP ${res.status}${body ? `: ${body.slice(0, 140)}` : ''}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 8 || !buf.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error(`mermaid.ink did not return a valid PNG image`);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
}

async function renderOne(code, outPath, opts, mmdcPath) {
  if (opts.dryRun) return 'dry-run';

  if (opts.engine === 'mmdc') {
    if (!mmdcPath) throw new Error('mmdc binary not found on PATH for --engine mmdc');
    renderViaMmdc(mmdcPath, code, outPath, opts.bg, opts.scale);
    return 'mmdc';
  }

  if (opts.engine === 'mermaid-ink') {
    if (opts.offline) throw new Error('Cannot use --engine mermaid-ink together with --offline');
    await renderViaMermaidInk(code, outPath, opts.bg);
    return 'mermaid-ink';
  }

  // auto mode: local mmdc first, then mermaid.ink unless --offline
  if (mmdcPath) {
    renderViaMmdc(mmdcPath, code, outPath, opts.bg, opts.scale);
    return 'mmdc';
  }
  if (opts.offline) {
    throw new Error('Offline mode enabled and local "mmdc" is not installed on PATH');
  }
  await renderViaMermaidInk(code, outPath, opts.bg);
  return 'mermaid-ink';
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }

  if (!['auto', 'mmdc', 'mermaid-ink'].includes(opts.engine)) {
    throw new Error(`Invalid --engine "${opts.engine}". Use auto, mmdc, or mermaid-ink.`);
  }
  if (!/^[0-9a-fA-F]{6}$/.test(opts.bg)) {
    throw new Error(`Invalid --bg "${opts.bg}". Expected 6-digit hex color (e.g., FFFFFF).`);
  }

  const jobs = [];
  if (opts.input) {
    if (!opts.output) throw new Error('--output <file.png> is required when using --input');
    const code = fs.readFileSync(path.resolve(opts.input), 'utf8').trim();
    if (!code) throw new Error(`Input Mermaid file is empty: ${opts.input}`);
    jobs.push({ code, outPath: path.resolve(opts.output) });
  } else if (opts.fromMarkdown) {
    const md = fs.readFileSync(path.resolve(opts.fromMarkdown), 'utf8');
    const blocks = extractMermaidBlocks(md);
    if (blocks.length === 0) {
      throw new Error(`No \`\`\`mermaid blocks found in ${opts.fromMarkdown}`);
    }
    const outDir = path.resolve(opts.outDir);
    blocks.forEach((code, idx) => {
      const fileName =
        blocks.length === 1
          ? `${opts.prefix}.png`
          : `${opts.prefix}-${String(idx + 1).padStart(2, '0')}.png`;
      jobs.push({ code, outPath: path.join(outDir, fileName) });
    });
  } else {
    throw new Error('Specify either --input <file.mmd> or --from-markdown <file.md>');
  }

  const mmdcPath = findLocalMmdc();
  for (const job of jobs) {
    const used = await renderOne(job.code, job.outPath, opts, mmdcPath);
    const bytes = opts.dryRun ? 0 : fs.statSync(job.outPath).size;
    console.log(`[${used}] bg=#${opts.bg} -> ${job.outPath}${opts.dryRun ? '' : ` (${bytes} bytes)`}`);
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
}
