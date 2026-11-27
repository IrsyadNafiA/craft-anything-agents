import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const KEBAB_CASE_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_LINES_WARN = 180;
const MAX_LINES_FAIL = 260;
const MAX_RULE_BYTES = 24_000;
const REPO_URL = 'https://github.com/IrsyadNafiA/craft-anything-agents';

const errors = [];
const warnings = [];

function fail(msg) {
  errors.push(msg);
}

function warn(msg) {
  warnings.push(msg);
}

function toPosix(relPath) {
  return relPath.split(path.sep).join('/');
}

function walkFiles(dir, result = []) {
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, result);
    } else if (entry.isFile()) {
      result.push(full);
    }
  }
  return result;
}

function parseFrontmatter(content, relPath) {
  const normalized = content.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    fail(`${relPath}: missing opening YAML frontmatter delimiter '---'`);
    return null;
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    fail(`${relPath}: missing closing YAML frontmatter delimiter '---'`);
    return null;
  }
  const raw = normalized.slice(4, endIdx);
  const lines = raw.split('\n');
  const fields = {};
  let currentKey = null;

  for (const line of lines) {
    const keyMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (keyMatch && !line.startsWith(' ') && !line.startsWith('\t')) {
      currentKey = keyMatch[1];
      const val = keyMatch[2].trim();
      if (val === '>-' || val === '|' || val === '>') {
        fields[currentKey] = '';
      } else {
        fields[currentKey] = val.replace(/^["']|["']$/g, '');
      }
    } else if (currentKey && (line.startsWith('  ') || line.startsWith('\t') || line.trim() === '')) {
      fields[currentKey] = `${fields[currentKey]} ${line.trim()}`.trim();
    } else {
      fail(`${relPath}: invalid YAML frontmatter line: ${line}`);
    }
  }
  return { fields, totalLines: normalized.split('\n').length };
}

function stripFencedCodeBlocks(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, '');
}

function checkRelativeLinks(filePath) {
  const relFile = toPosix(path.relative(ROOT, filePath));
  const raw = fs.readFileSync(filePath, 'utf8');
  const cleaned = stripFencedCodeBlocks(raw);
  const linkRe = /!?\[[^\]]+\]\(([^)]+)\)/g;

  for (const match of cleaned.matchAll(linkRe)) {
    const rawTarget = match[1].trim();
    if (
      rawTarget.startsWith('http://') ||
      rawTarget.startsWith('https://') ||
      rawTarget.startsWith('mailto:') ||
      rawTarget.startsWith('#')
    ) {
      continue;
    }
    const targetWithoutAnchor = rawTarget.split('#')[0];
    if (!targetWithoutAnchor) continue;

    let decodedTarget = targetWithoutAnchor;
    try {
      decodedTarget = decodeURIComponent(targetWithoutAnchor);
    } catch {
      // keep raw if malformed percent-encoding
    }
    const resolved = path.resolve(path.dirname(filePath), decodedTarget);
    if (!fs.existsSync(resolved)) {
      fail(`${relFile}: broken relative link -> ${rawTarget}`);
    }
  }
}

// 0. Ensure legacy folders do not exist
for (const legacyDir of ['skills', 'examples']) {
  if (fs.existsSync(path.join(ROOT, legacyDir))) {
    fail(`Legacy directory "${legacyDir}/" should not exist after migration to .agents/`);
  }
}

// 1. Validate .agents/skills/* (SKILL.md + agents/openai.yaml)
const skillsRoot = path.join(ROOT, '.agents', 'skills');
const discoveredSkills = [];
const skillNames = [];

if (!fs.existsSync(skillsRoot)) {
  fail('Missing .agents/skills directory');
} else {
  for (const entry of fs.readdirSync(skillsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillDir = path.join(skillsRoot, entry.name);
    const skillFile = path.join(skillDir, 'SKILL.md');
    const openaiYamlFile = path.join(skillDir, 'agents', 'openai.yaml');
    const relSkillDir = `./.agents/skills/${entry.name}`;
    const relSkillFile = toPosix(path.relative(ROOT, skillFile));
    const relOpenaiYaml = toPosix(path.relative(ROOT, openaiYamlFile));

    if (!fs.existsSync(skillFile)) {
      fail(`Skill directory missing SKILL.md: ${relSkillDir}`);
      continue;
    }

    discoveredSkills.push(relSkillDir);
    skillNames.push(entry.name);

    const content = fs.readFileSync(skillFile, 'utf8');
    const parsed = parseFrontmatter(content, relSkillFile);
    let isUserInvokedOnly = false;

    if (parsed) {
      const { fields, totalLines } = parsed;
      if (!fields.name) {
        fail(`${relSkillFile}: frontmatter missing 'name'`);
      } else {
        if (!KEBAB_CASE_RE.test(fields.name)) {
          fail(`${relSkillFile}: 'name' (${fields.name}) must be kebab-case`);
        }
        if (fields.name !== entry.name) {
          fail(`${relSkillFile}: 'name' (${fields.name}) does not match folder name (${entry.name})`);
        }
      }
      if (!fields.description) {
        fail(`${relSkillFile}: frontmatter missing 'description'`);
      }
      if (fields['disable-model-invocation'] === 'true') {
        isUserInvokedOnly = true;
      }
      if (totalLines > MAX_LINES_FAIL) {
        fail(`${relSkillFile}: ${totalLines} lines exceeds hard limit (${MAX_LINES_FAIL}) for progressive disclosure`);
      } else if (totalLines > MAX_LINES_WARN) {
        warn(`${relSkillFile}: ${totalLines} lines exceeds recommended target (${MAX_LINES_WARN})`);
      }
    }

    if (!fs.existsSync(openaiYamlFile)) {
      fail(`Skill missing Codex metadata: ${relOpenaiYaml}`);
    } else {
      const yamlRaw = fs.readFileSync(openaiYamlFile, 'utf8');
      if (!/display_name:\s*".+"/.test(yamlRaw)) {
        fail(`${relOpenaiYaml}: missing display_name`);
      }
      if (!/short_description:\s*".+"/.test(yamlRaw)) {
        fail(`${relOpenaiYaml}: missing short_description`);
      }
      const hasDisallowImplicit = /allow_implicit_invocation:\s*false/.test(yamlRaw);
      if (isUserInvokedOnly && !hasDisallowImplicit) {
        fail(`${relOpenaiYaml}: SKILL.md sets disable-model-invocation: true, so openai.yaml must set allow_implicit_invocation: false`);
      }
      if (!isUserInvokedOnly && hasDisallowImplicit) {
        fail(`${relOpenaiYaml}: sets allow_implicit_invocation: false without disable-model-invocation: true in SKILL.md`);
      }
    }
  }
}

// 2. Validate .agents/rules/*.md and .agents/agents/*.md
const rulesDir = path.join(ROOT, '.agents', 'rules');
const ruleFiles = walkFiles(rulesDir).filter((f) => f.endsWith('.md'));
if (ruleFiles.length === 0) {
  fail('Expected at least one rule markdown file under .agents/rules/');
}
for (const rf of ruleFiles) {
  const rel = toPosix(path.relative(ROOT, rf));
  const stat = fs.statSync(rf);
  if (stat.size === 0) fail(`${rel}: rule file is empty`);
  if (stat.size > MAX_RULE_BYTES) {
    fail(`${rel}: rule size ${stat.size} bytes exceeds Antigravity 24,000-byte cap`);
  }
}

const agentsDir = path.join(ROOT, '.agents', 'agents');
const agentFiles = walkFiles(agentsDir).filter((f) => f.endsWith('.md'));
if (agentFiles.length === 0) {
  fail('Expected at least one subagent definition under .agents/agents/');
}
for (const af of agentFiles) {
  const rel = toPosix(path.relative(ROOT, af));
  if (fs.statSync(af).size === 0) fail(`${rel}: subagent file is empty`);
}

// 3. Validate .agents/mcp_config.*.example.json
const agentsRoot = path.join(ROOT, '.agents');
const mcpExampleFiles = fs.existsSync(agentsRoot)
  ? fs
      .readdirSync(agentsRoot)
      .filter((n) => n.startsWith('mcp_config.') && n.endsWith('.example.json'))
      .map((n) => path.join(agentsRoot, n))
  : [];

if (mcpExampleFiles.length < 2) {
  fail('Expected headless and bridge MCP example configs under .agents/');
}
for (const mf of mcpExampleFiles) {
  const rel = toPosix(path.relative(ROOT, mf));
  const raw = fs.readFileSync(mf, 'utf8');
  try {
    JSON.parse(raw);
  } catch (err) {
    fail(`${rel}: invalid JSON (${err.message})`);
  }
  if (path.basename(mf) === 'mcp_config.bridge.example.json') {
    if (raw.includes('--automation-read-root') || raw.includes('--automation-write-root')) {
      fail(`${rel}: live bridge config must NOT include --automation-read-root or --automation-write-root`);
    }
    if (!raw.includes('--connect')) {
      fail(`${rel}: live bridge config must include --connect`);
    }
  }
}

// 4. Validate relative markdown links across all markdown files
const allMarkdownFiles = walkFiles(ROOT).filter((f) => f.endsWith('.md'));
for (const mdFile of allMarkdownFiles) {
  checkRelativeLinks(mdFile);
}

// 5. Validate .claude-plugin/plugin.json and marketplace.json parity
const pluginJsonPath = path.join(ROOT, '.claude-plugin', 'plugin.json');
const marketplaceJsonPath = path.join(ROOT, '.claude-plugin', 'marketplace.json');

let pluginJson = null;
let marketplaceJson = null;

try {
  pluginJson = JSON.parse(fs.readFileSync(pluginJsonPath, 'utf8'));
} catch (err) {
  fail(`.claude-plugin/plugin.json: invalid JSON (${err.message})`);
}

try {
  marketplaceJson = JSON.parse(fs.readFileSync(marketplaceJsonPath, 'utf8'));
} catch (err) {
  fail(`.claude-plugin/marketplace.json: invalid JSON (${err.message})`);
}

const expectedSorted = [...discoveredSkills].sort();

if (pluginJson) {
  if (pluginJson.name !== 'craft-anything-skills') {
    fail(`.claude-plugin/plugin.json: expected name "craft-anything-skills", got "${pluginJson.name}"`);
  }
  if (pluginJson.repository !== REPO_URL) {
    fail(`.claude-plugin/plugin.json: "repository" must be string URL "${REPO_URL}"`);
  }
  if (!Array.isArray(pluginJson.skills)) {
    fail(`.claude-plugin/plugin.json: missing "skills" array`);
  } else {
    for (const s of pluginJson.skills) {
      const target = path.resolve(ROOT, s, 'SKILL.md');
      if (!fs.existsSync(target)) {
        fail(`.claude-plugin/plugin.json: declared skill missing SKILL.md -> ${s}`);
      }
    }
    const pluginSorted = [...pluginJson.skills].sort();
    if (JSON.stringify(pluginSorted) !== JSON.stringify(expectedSorted)) {
      fail(`.claude-plugin/plugin.json: skills[] does not match discovered .agents/skills/*`);
    }
  }
}

if (marketplaceJson) {
  if (marketplaceJson.name !== 'craft-anything-agents') {
    fail(`.claude-plugin/marketplace.json: expected name "craft-anything-agents", got "${marketplaceJson.name}"`);
  }
  const entry = Array.isArray(marketplaceJson.plugins) ? marketplaceJson.plugins[0] : null;
  if (!entry || entry.name !== 'craft-anything-skills' || !Array.isArray(entry.skills)) {
    fail(`.claude-plugin/marketplace.json: plugins[0] ("craft-anything-skills") with skills[] is required`);
  } else {
    const marketSorted = [...entry.skills].sort();
    if (JSON.stringify(marketSorted) !== JSON.stringify(expectedSorted)) {
      fail(`.claude-plugin/marketplace.json: plugins[0].skills[] does not match discovered .agents/skills/*`);
    }
  }
}

// 6. Validate README.md and docs/skill-directory.md mention every skill, rule, and subagent
const rootReadmePath = path.join(ROOT, 'README.md');
const skillDirDocPath = path.join(ROOT, 'docs', 'skill-directory.md');
const rootReadme = fs.existsSync(rootReadmePath) ? fs.readFileSync(rootReadmePath, 'utf8') : '';
const skillDirDoc = fs.existsSync(skillDirDocPath) ? fs.readFileSync(skillDirDocPath, 'utf8') : '';

if (!rootReadme) fail('Missing top-level README.md');
if (!skillDirDoc) fail('Missing docs/skill-directory.md');

for (const skillName of skillNames) {
  if (rootReadme && !rootReadme.includes(skillName)) {
    fail(`README.md: missing reference to skill "${skillName}"`);
  }
  if (skillDirDoc && !skillDirDoc.includes(skillName)) {
    fail(`docs/skill-directory.md: missing reference to skill "${skillName}"`);
  }
}
for (const rf of ruleFiles) {
  const base = path.basename(rf);
  if (rootReadme && !rootReadme.includes(base)) fail(`README.md: missing reference to rule "${base}"`);
  if (skillDirDoc && !skillDirDoc.includes(base)) fail(`docs/skill-directory.md: missing reference to rule "${base}"`);
}
for (const af of agentFiles) {
  const base = path.basename(af);
  if (rootReadme && !rootReadme.includes(base)) fail(`README.md: missing reference to subagent "${base}"`);
  if (skillDirDoc && !skillDirDoc.includes(base)) fail(`docs/skill-directory.md: missing reference to subagent "${base}"`);
}

// 7. Ensure no unresolved <owner> placeholders remain in repo files
const textFiles = walkFiles(ROOT).filter((f) => /\.(md|json|mjs|ps1|sh|yaml|yml)$/i.test(f));
for (const tf of textFiles) {
  if (tf === __filename) continue;
  const rel = toPosix(path.relative(ROOT, tf));
  const raw = fs.readFileSync(tf, 'utf8');
  if (raw.includes('<owner>')) {
    fail(`${rel}: contains unresolved "<owner>" placeholder`);
  }
}

// Summary output
console.log('=== craft-anything-agents validation ===');
console.log(`Promoted skills checked : ${discoveredSkills.length}`);
console.log(`Workspace rules checked : ${ruleFiles.length}`);
console.log(`Subagents checked       : ${agentFiles.length}`);
console.log(`MCP examples checked    : ${mcpExampleFiles.length}`);
console.log(`Markdown files checked  : ${allMarkdownFiles.length}`);

if (warnings.length > 0) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('\nValidation FAILED:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('\nAll checks PASSED.');
