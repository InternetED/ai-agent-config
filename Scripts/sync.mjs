#!/usr/bin/env node

import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const PACKAGE_ID = "com.interneted.ai-agent-config";
const START_MARKER = `# >>> ${PACKAGE_ID}:mcp (generated; do not edit)`;
const END_MARKER = `# <<< ${PACKAGE_ID}:mcp`;
const OWNER_FILE = ".ai-agent-config-owner.json";
const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(scriptDirectory, "..");

function fail(message) {
  throw new Error(message);
}

function parseArguments(argv) {
  const options = {
    command: "help",
    home: null,
    scope: null,
    project: process.cwd(),
    manifest: path.join(packageRoot, "Config", "mcp.servers.json"),
    output: null,
    prune: false,
    force: false,
    dryRun: false,
  };

  if (argv[0] && !argv[0].startsWith("--")) options.command = argv.shift();

  while (argv.length > 0) {
    const argument = argv.shift();
    if (argument === "--home") options.home = path.resolve(argv.shift() ?? fail("--home requires a path"));
    else if (argument === "--scope") options.scope = argv.shift() ?? fail("--scope requires user or project");
    else if (argument === "--project") options.project = path.resolve(argv.shift() ?? fail("--project requires a path"));
    else if (argument === "--manifest") options.manifest = path.resolve(argv.shift() ?? fail("--manifest requires a path"));
    else if (argument === "--output") options.output = path.resolve(argv.shift() ?? fail("--output requires a path"));
    else if (argument === "--prune") options.prune = true;
    else if (argument === "--force") options.force = true;
    else if (argument === "--dry-run") options.dryRun = true;
    else fail(`Unknown option: ${argument}`);
  }

  if (!new Set(["help", "check", "generate", "install", "uninstall"]).has(options.command)) {
    fail(`Unknown command: ${options.command}`);
  }
  if (options.scope !== null && !new Set(["user", "project"]).has(options.scope)) {
    fail("--scope must be user or project");
  }
  if (["install", "uninstall"].includes(options.command) && options.scope === null) {
    fail(`${options.command} requires --scope user or --scope project`);
  }
  // --home isolates a run completely, so the variables of the real user do not apply.
  options.claudeConfigDir = options.home === null && process.env.CLAUDE_CONFIG_DIR ? path.resolve(process.env.CLAUDE_CONFIG_DIR) : null;
  options.codexHome = options.home === null && process.env.CODEX_HOME ? path.resolve(process.env.CODEX_HOME) : null;
  options.home ??= os.homedir();
  return options;
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    fail(`Cannot read JSON ${filePath}: ${error.message}`);
  }
}

function validateEnvironmentName(value, location) {
  if (typeof value !== "string" || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(value)) {
    fail(`${location} must be an environment-variable name`);
  }
}

function validateManifest(manifest) {
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) fail("MCP manifest must be an object");
  if (manifest.schemaVersion !== 1) fail("MCP manifest schemaVersion must be 1");
  if (!manifest.servers || typeof manifest.servers !== "object" || Array.isArray(manifest.servers)) {
    fail("MCP manifest servers must be an object");
  }

  for (const [name, server] of Object.entries(manifest.servers)) {
    if (!/^[A-Za-z0-9_-]+$/.test(name)) fail(`Invalid MCP server name: ${name}`);
    if (!server || typeof server !== "object" || Array.isArray(server)) fail(`MCP server ${name} must be an object`);
    if (!new Set(["stdio", "http"]).has(server.transport)) fail(`MCP server ${name} has unsupported transport`);
    if (server.enabled !== undefined && typeof server.enabled !== "boolean") fail(`MCP server ${name}.enabled must be a boolean`);

    if (server.transport === "stdio") {
      if (typeof server.command !== "string" || server.command.length === 0) fail(`MCP server ${name} needs command`);
      if (server.args !== undefined && (!Array.isArray(server.args) || server.args.some((item) => typeof item !== "string"))) {
        fail(`MCP server ${name}.args must be an array of strings`);
      }
      if (server.env !== undefined && (!server.env || typeof server.env !== "object" || Array.isArray(server.env))) {
        fail(`MCP server ${name}.env must be an object`);
      }
      for (const [key, value] of Object.entries(server.env ?? {})) {
        validateEnvironmentName(key, `MCP server ${name}.env key`);
        if (typeof value !== "string") fail(`MCP server ${name}.env.${key} must be a string`);
      }
      if (server.envVars !== undefined && !Array.isArray(server.envVars)) fail(`MCP server ${name}.envVars must be an array`);
      for (const envName of server.envVars ?? []) validateEnvironmentName(envName, `MCP server ${name}.envVars`);
    }

    if (server.transport === "http") {
      if (typeof server.url !== "string" || !/^https?:\/\//.test(server.url)) fail(`MCP server ${name} needs an HTTP(S) URL`);
      if (server.bearerTokenEnv !== undefined) validateEnvironmentName(server.bearerTokenEnv, `MCP server ${name}.bearerTokenEnv`);
      if (server.headersFromEnv !== undefined && (!server.headersFromEnv || typeof server.headersFromEnv !== "object" || Array.isArray(server.headersFromEnv))) {
        fail(`MCP server ${name}.headersFromEnv must be an object`);
      }
      for (const envName of Object.values(server.headersFromEnv ?? {})) {
        validateEnvironmentName(envName, `MCP server ${name}.headersFromEnv`);
      }
    }
  }

  return Object.fromEntries(Object.entries(manifest.servers).filter(([, server]) => server.enabled !== false));
}

function parseSkillFrontmatter(contents, filePath) {
  const match = contents.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) fail(`${filePath} needs YAML frontmatter`);
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.+)$/);
    if (field) fields[field[1]] = field[2].trim().replace(/^['"]|['"]$/g, "");
  }
  if (!fields.name) fail(`${filePath} needs a name`);
  if (!fields.description) fail(`${filePath} needs a description`);
  return fields;
}

function validateSkills() {
  const skillsRoot = path.join(packageRoot, "Skills");
  const entries = fs.readdirSync(skillsRoot, { withFileTypes: true }).filter((entry) => entry.isDirectory());
  const skills = [];
  for (const entry of entries) {
    if (!/^[a-z0-9-]+$/.test(entry.name)) fail(`Invalid skill directory name: ${entry.name}`);
    const skillPath = path.join(skillsRoot, entry.name);
    const skillFile = path.join(skillPath, "SKILL.md");
    if (!fs.existsSync(skillFile)) fail(`${skillPath} is missing SKILL.md`);
    const fields = parseSkillFrontmatter(fs.readFileSync(skillFile, "utf8"), skillFile);
    if (fields.name !== entry.name) fail(`${skillFile} name must match its directory (${entry.name})`);
    skills.push({ name: entry.name, source: skillPath });
  }
  return skills.sort((left, right) => left.name.localeCompare(right.name));
}

const tomlString = (value) => JSON.stringify(value);
const tomlArray = (values) => `[${values.map(tomlString).join(", ")}]`;

function renderCodex(servers) {
  const lines = [];
  for (const [name, server] of Object.entries(servers).sort(([a], [b]) => a.localeCompare(b))) {
    const table = `mcp_servers.${tomlString(name)}`;
    lines.push(`[${table}]`);
    if (server.transport === "stdio") {
      lines.push(`command = ${tomlString(server.command)}`);
      if ((server.args ?? []).length > 0) lines.push(`args = ${tomlArray(server.args)}`);
      if ((server.envVars ?? []).length > 0) lines.push(`env_vars = ${tomlArray(server.envVars)}`);
      const envEntries = Object.entries(server.env ?? {});
      if (envEntries.length > 0) {
        lines.push("", `[${table}.env]`);
        for (const [key, value] of envEntries.sort(([a], [b]) => a.localeCompare(b))) lines.push(`${key} = ${tomlString(value)}`);
      }
    } else {
      lines.push(`url = ${tomlString(server.url)}`);
      if (server.bearerTokenEnv) lines.push(`bearer_token_env_var = ${tomlString(server.bearerTokenEnv)}`);
      const headerEntries = Object.entries(server.headersFromEnv ?? {});
      if (headerEntries.length > 0) {
        lines.push("", `[${table}.env_http_headers]`);
        for (const [header, envName] of headerEntries.sort(([a], [b]) => a.localeCompare(b))) {
          lines.push(`${tomlString(header)} = ${tomlString(envName)}`);
        }
      }
    }
    lines.push("");
  }
  return lines.join("\n").trimEnd();
}

function renderClaudeObject(servers) {
  const mcpServers = {};
  for (const [name, server] of Object.entries(servers).sort(([a], [b]) => a.localeCompare(b))) {
    if (server.transport === "stdio") {
      const entry = { type: "stdio", command: server.command };
      if ((server.args ?? []).length > 0) entry.args = server.args;
      const env = { ...(server.env ?? {}) };
      for (const envName of server.envVars ?? []) env[envName] = `\${${envName}}`;
      if (Object.keys(env).length > 0) entry.env = env;
      mcpServers[name] = entry;
    } else {
      const entry = { type: "http", url: server.url };
      const headers = {};
      if (server.bearerTokenEnv) headers.Authorization = `Bearer \${${server.bearerTokenEnv}}`;
      for (const [header, envName] of Object.entries(server.headersFromEnv ?? {})) headers[header] = `\${${envName}}`;
      if (Object.keys(headers).length > 0) entry.headers = headers;
      mcpServers[name] = entry;
    }
  }
  return { mcpServers };
}

const TOML_TOKEN = /"""(?:\\[\s\S]|(?!""")[\s\S])*"""|'''[\s\S]*?'''|"(?:\\[^\r\n]|[^"\\\r\n])*"|'[^'\r\n]*'|#[^\r\n]*|\r?\n|[A-Za-z0-9_-]+|[^\s]/g;

function readTomlKey(tokens, start) {
  const parts = [];
  let index = start;
  while (index < tokens.length) {
    const token = tokens[index];
    if (token.startsWith('"""') || token.startsWith("'''")) break;
    if (token.startsWith('"')) {
      const escapes = { b: "\b", t: "\t", n: "\n", f: "\f", r: "\r", '"': '"', "\\": "\\" };
      parts.push(token.slice(1, -1).replace(/\\(?:u([0-9A-Fa-f]{4})|U([0-9A-Fa-f]{8})|([btnfr"\\]))/g, (_, short, long, escaped) =>
        escaped === undefined ? String.fromCodePoint(Number.parseInt(short ?? long, 16)) : escapes[escaped],
      ));
    } else if (token.startsWith("'")) parts.push(token.slice(1, -1));
    else if (/^[A-Za-z0-9_-]+$/.test(token)) parts.push(token);
    else break;
    index += 1;
    if (tokens[index] !== ".") break;
    index += 1;
  }
  return { parts, index };
}

// Split TOML into { header, text }. Comments directly above a table go with it.
function splitTomlTables(contents) {
  const sections = [];
  let sectionStart = 0;
  let header = null;
  let triviaStart = 0;
  let depth = 0;
  let atStatement = true;
  let hasContent = false;
  const close = (end) => {
    const text = contents.slice(sectionStart, end).trim();
    if (text) sections.push({ header, text });
    sectionStart = end;
  };
  for (const match of contents.matchAll(TOML_TOKEN)) {
    const token = match[0];
    if (token === "\n" || token === "\r\n") {
      if (depth > 0) continue;
      if (hasContent) triviaStart = match.index + token.length;
      hasContent = false;
      atStatement = true;
      continue;
    }
    if (token.startsWith("#")) continue;
    if (atStatement && token === "[") {
      close(triviaStart);
      const tokens = contents.slice(match.index).match(/^\[\[?([^\r\n]*)/)[1].match(TOML_TOKEN) ?? [];
      header = readTomlKey(tokens, 0).parts;
    }
    atStatement = false;
    hasContent = true;
    if (token === "[" || token === "{") depth += 1;
    else if (token === "]" || token === "}") depth -= 1;
  }
  close(triviaStart);
  header = null;
  close(contents.length);
  return sections;
}

// Codex writes the user's own tables inside our block, because its last comment
// is the end of the file. Drop only what we rendered. `moved` goes outside the
// block; `attached` extends one of our servers, so it must stay next to it.
function takeManagedCodexBlock(contents, previousNames, serverNames) {
  const start = contents.indexOf(START_MARKER);
  if (start < 0) return { contents: contents.trimEnd(), attached: [] };
  const end = contents.indexOf(END_MARKER, start);
  if (end < 0) fail("Codex config contains an unterminated AI Agent Config block");
  const block = contents.slice(start + START_MARKER.length, end);
  // We always quote the server name. Codex quotes it only when it has to.
  const quoted = [...block.matchAll(/^\[mcp_servers\."([A-Za-z0-9_-]+)"/gm)].map((match) => match[1]);
  const ours = new Set([...previousNames, ...quoted]);
  const moved = [];
  const attached = [];
  for (const { header, text } of splitTomlTables(block)) {
    if (header?.[0] !== "mcp_servers" || !ours.has(header[1])) moved.push(text);
    else if (header.length > 2 && !(header.length === 3 && ["env", "env_http_headers"].includes(header[2])) && serverNames.includes(header[1])) attached.push(text);
  }
  const before = contents.slice(0, start);
  const after = contents.slice(end + END_MARKER.length);
  const outside = moved.length === 0 ? `${before}${after}` : [before.trimEnd(), ...moved, after.trimStart()].filter(Boolean).join("\n\n");
  return { contents: outside.trimEnd(), attached };
}

// Inspect TOML declarations, not values: quoted keys and multiline strings must
// not hide a collision or make an unrelated string look like an MCP table.
function assertNoCodexCollisions(contents, serverNames) {
  if (serverNames.length === 0) return;
  const names = new Set(serverNames);
  const tokens = contents.match(TOML_TOKEN) ?? [];
  let index = 0;
  let table = [];
  const key = () => {
    const result = readTomlKey(tokens, index);
    index = result.index;
    return result.parts;
  };
  const check = (parts) => {
    if (parts[0] === "mcp_servers" && names.has(parts[1])) {
      fail(`MCP server ${parts[1]} already exists outside the managed Codex block`);
    }
  };
  while (index < tokens.length) {
    if (tokens[index].startsWith("#") || tokens[index].includes("\n")) { index += 1; continue; }
    if (tokens[index] === "[") {
      index += 1;
      const arrayTable = tokens[index] === "[";
      if (arrayTable) index += 1;
      table = key();
      check(table);
      if (arrayTable && table.length === 1 && table[0] === "mcp_servers") fail("Cannot extend an MCP array table; use standard MCP tables");
      while (index < tokens.length && tokens[index] !== "\n" && tokens[index] !== "\r\n") index += 1;
      continue;
    }
    const parts = [...table, ...key()];
    if (tokens[index] === "=") {
      check(parts);
      if (parts.length === 1 && parts[0] === "mcp_servers") {
        fail("Cannot extend an inline MCP namespace; use standard [mcp_servers.NAME] tables");
      }
    }
    // Arrays/inline tables may span lines. Strings are single tokens.
    let depth = 0;
    do {
      const token = tokens[index++];
      if (token === "[" || token === "{") depth += 1;
      else if (token === "]" || token === "}") depth -= 1;
      else if ((token === "\n" || token === "\r\n") && depth === 0) break;
    } while (index < tokens.length);
  }
}


function writeFile(filePath, contents, options) {
  if (options.dryRun) {
    console.log(`[dry-run] write ${filePath}`);
    return;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents, "utf8");
}

// Other programs rewrite these files while we run. Compute the new contents from
// a fresh read, and replace the file by rename so a crash cannot truncate it.
function updateFile(filePath, computeNext, backupRoot, options) {
  const target = fs.existsSync(filePath) ? fs.realpathSync(filePath) : filePath;
  const read = () => (fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null);
  const temporary = `${target}.${process.pid}.tmp`;
  let lastProblem = "it keeps changing";
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    const before = read();
    const next = computeNext(before);
    if (next === before) return;
    if (options.dryRun) {
      console.log(`[dry-run] write ${filePath}`);
      return;
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    try {
      fs.writeFileSync(temporary, next, "utf8");
      if (before !== null) {
        fs.chmodSync(temporary, fs.statSync(target).mode);
        if (backupRoot) {
          fs.mkdirSync(backupRoot, { recursive: true });
          fs.copyFileSync(target, path.join(backupRoot, path.basename(filePath)));
        }
      }
      if (read() === before) {
        fs.renameSync(temporary, target);
        return;
      }
    } catch (error) {
      // Windows reports these while another process has the file open.
      if (!["EPERM", "EACCES", "EBUSY"].includes(error.code)) throw error;
      lastProblem = error.message;
    } finally {
      fs.rmSync(temporary, { force: true });
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, attempt * 50);
  }
  fail(`Cannot update ${filePath}: ${lastProblem}. Close programs using it and run the installation again`);
}

function assertDirectChild(root, target) {
  const relative = path.relative(path.resolve(root), path.resolve(target));
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative) || relative.includes(path.sep)) {
    fail(`Refusing to manage unsafe path: ${target}`);
  }
}

function isRealDirectory(target) {
  return fs.lstatSync(target, { throwIfNoEntry: false })?.isDirectory() ?? false;
}

function isUnmanagedSkill(destination) {
  if (!fs.lstatSync(destination, { throwIfNoEntry: false }) || fs.existsSync(path.join(destination, OWNER_FILE))) return false;
  // An interruption around the marker's own creation or removal leaves an empty directory.
  return !(isRealDirectory(destination) && fs.readdirSync(destination).length === 0);
}

// A filter keeps Node on its JavaScript copy. The native copy in Node 22 crashes
// or silently skips files on Windows when the path has non-ASCII characters.
function copyTree(source, destination) {
  fs.cpSync(source, destination, { recursive: true, filter: () => true });
}

// Git on Windows and npm packages lose the executable bit. Tools that install
// their dependencies beside themselves must not get those into the user's commits.
function finishSkillFiles(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) finishSkillFiles(file);
    else if (entry.name === "package.json") fs.writeFileSync(path.join(directory, ".gitignore"), "node_modules/\n", "utf8");
    else if (process.platform !== "win32" && fs.readFileSync(file).subarray(0, 2).toString("latin1") === "#!") fs.chmodSync(file, 0o755);
  }
}

// --force replaces the user's own Skill, so keep it. Moving a link keeps its target.
function backUpSkill(destination, backup) {
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  try {
    fs.renameSync(destination, backup);
  } catch (error) {
    if (error.code !== "EXDEV") throw error;
    if (isRealDirectory(destination)) copyTree(destination, backup);
    fs.rmSync(destination, { recursive: true, force: true });
  }
  console.log(`Moved your existing ${destination} to ${backup}`);
}

// The marker is written before any content and removed after all of it, so an
// interrupted copy or removal is still recognized as ours by the next run.
function installSkill(skill, destinationRoot, skillBackupRoot, options) {
  const destination = path.join(destinationRoot, skill.name);
  const unmanaged = isUnmanagedSkill(destination);
  if (options.dryRun) {
    if (unmanaged) console.log(`[dry-run] move ${destination} -> ${path.join(skillBackupRoot, skill.name)}`);
    console.log(`[dry-run] install skill ${skill.name} -> ${destination}`);
    return;
  }
  if (unmanaged) backUpSkill(destination, path.join(skillBackupRoot, skill.name));
  if (!isRealDirectory(destination)) fs.rmSync(destination, { force: true });
  fs.mkdirSync(destination, { recursive: true });
  fs.writeFileSync(path.join(destination, OWNER_FILE), `${JSON.stringify({ package: PACKAGE_ID, skill: skill.name }, null, 2)}\n`, "utf8");
  clearManagedSkill(destination);
  copyTree(skill.source, destination);
  finishSkillFiles(destination);
}

function clearManagedSkill(destination) {
  for (const entry of fs.readdirSync(destination)) {
    if (entry !== OWNER_FILE) fs.rmSync(path.join(destination, entry), { recursive: true, force: true });
  }
}

function pruneSkills(previousNames, currentNames, destinationRoot, options) {
  if (!options.prune) return;
  for (const name of previousNames.filter((item) => !currentNames.includes(item))) {
    const destination = path.join(destinationRoot, name);
    assertDirectChild(destinationRoot, destination);
    if (!fs.existsSync(path.join(destination, OWNER_FILE))) continue;
    if (options.dryRun) console.log(`[dry-run] prune skill ${destination}`);
    else {
      if (isRealDirectory(destination)) clearManagedSkill(destination);
      fs.rmSync(destination, { recursive: true, force: true });
    }
  }
}

function fingerprint(value) {
  const sortKeys = (item) => {
    if (Array.isArray(item)) return item.map(sortKeys);
    if (!item || typeof item !== "object") return item;
    return Object.fromEntries(Object.keys(item).sort().map((key) => [key, sortKeys(item[key])]));
  };
  return crypto.createHash("sha256").update(JSON.stringify(sortKeys(value))).digest("hex");
}

function parseClaudeConfig(text, claudePath) {
  let config;
  try {
    config = JSON.parse(text ?? "{}");
  } catch (error) {
    fail(`Cannot update ${claudePath}: ${error.message}`);
  }
  if (!config || typeof config !== "object" || Array.isArray(config)) fail(`${claudePath} must contain a JSON object`);
  if (config.mcpServers !== undefined && (!config.mcpServers || typeof config.mcpServers !== "object" || Array.isArray(config.mcpServers))) {
    fail(`${claudePath}.mcpServers must contain a JSON object`);
  }
  config.mcpServers ??= {};
  return config;
}

function generate(servers, options) {
  const outputRoot = options.output ?? path.join(options.home, ".ai-agent-config", "generated");
  writeFile(path.join(outputRoot, "codex-mcp.toml"), `${renderCodex(servers)}\n`, options);
  writeFile(path.join(outputRoot, "claude-mcp.json"), `${JSON.stringify(renderClaudeObject(servers), null, 2)}\n`, options);
  console.log(`Generated Claude and Codex MCP configurations in ${outputRoot}`);
}

// Uninstalling is installing nothing with --prune, and then forgetting the state.
function uninstall(options) {
  install({}, [], { ...options, prune: true, uninstall: true });
}

function install(servers, skills, options) {
  const targetRoot = options.scope === "project" ? options.project : options.home;
  const stateRoot = path.join(targetRoot, ".ai-agent-config");
  const statePath = path.join(stateRoot, "state.json");
  if (options.uninstall && !fs.existsSync(statePath)) fail(`Nothing to uninstall: ${statePath} does not exist`);
  const previousState = fs.existsSync(statePath) ? readJson(statePath) : {};
  const previousSkillNames = previousState.skillNames ?? [];
  const previousMcpNames = previousState.mcpNames ?? [];
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupRoot = path.join(stateRoot, "backups", timestamp);
  const project = options.scope === "project";
  let paths = {
    claudeSkills: path.join((!project && options.claudeConfigDir) || path.join(targetRoot, ".claude"), "skills"),
    claudeConfig: project ? path.join(targetRoot, ".mcp.json") : path.join(options.claudeConfigDir ?? targetRoot, ".claude.json"),
    codexConfig: path.join((!project && options.codexHome) || path.join(targetRoot, ".codex"), "config.toml"),
  };
  // A project's state file can come from someone else's commit, so never take paths from it.
  const previousPaths = project ? {} : previousState.paths ?? {};
  if (options.uninstall) paths = { ...paths, ...previousPaths };
  for (const [name, previous] of Object.entries(previousPaths)) {
    if (previous !== paths[name]) console.warn(`Warning: the previous installation used ${previous}, and this one uses ${paths[name]}. The old files stay there. To remove them, uninstall before you change CLAUDE_CONFIG_DIR or CODEX_HOME.`);
  }
  const codexSkills = path.join(targetRoot, ".agents", "skills");
  const { claudeSkills } = paths;
  const skillNames = skills.map((skill) => skill.name);
  const serverNames = Object.keys(servers).sort();

  const codexPath = paths.codexConfig;
  const renderedCodex = renderCodex(servers);
  const nextCodex = (text) => {
    if (text === null && !renderedCodex) return null;
    let { contents, attached } = takeManagedCodexBlock(text ?? "", previousMcpNames, serverNames);
    assertNoCodexCollisions(contents, serverNames);
    if (renderedCodex) contents = `${contents}${contents ? "\n\n" : ""}${START_MARKER}\n${[renderedCodex, ...attached].join("\n\n")}\n${END_MARKER}`;
    return `${contents.trimEnd()}\n`;
  };

  const claudePath = paths.claudeConfig;
  const existingClaudeText = fs.existsSync(claudePath) ? fs.readFileSync(claudePath, "utf8") : null;
  const existingServers = parseClaudeConfig(existingClaudeText, claudePath).mcpServers;
  const renderedServers = renderClaudeObject(servers).mcpServers;
  // An MCP entry is ours if we wrote that content, not merely if the name matches.
  // State from 0.13.0 and earlier has no fingerprints; trust its names once.
  const previousPrints = Object.fromEntries(previousMcpNames.map((name) => [
    name,
    previousState.mcpFingerprints?.[name]
      ?? (!previousState.mcpFingerprints && Object.hasOwn(existingServers, name) ? [fingerprint(existingServers[name])] : []),
  ]));
  const nextPrints = Object.fromEntries(serverNames.map((name) => [name, [fingerprint(renderedServers[name])]]));
  const isManaged = (name, entry) => {
    const print = fingerprint(entry);
    return Boolean(previousPrints[name]?.includes(print) || nextPrints[name]?.includes(print));
  };
  const nextClaude = (text) => {
    if (text === null && serverNames.length === 0) return null;
    const config = parseClaudeConfig(text, claudePath);
    for (const name of serverNames) {
      if (Object.hasOwn(config.mcpServers, name) && !isManaged(name, config.mcpServers[name])) {
        fail(`MCP server ${name} already exists and is not managed, or was edited after installation, in ${claudePath}. Rename or remove it, then retry`);
      }
    }
    if (options.prune) {
      for (const name of previousMcpNames) {
        if (!Object.hasOwn(servers, name) && Object.hasOwn(config.mcpServers, name) && isManaged(name, config.mcpServers[name])) {
          delete config.mcpServers[name];
        }
      }
    }
    Object.assign(config.mcpServers, renderedServers);
    return `${JSON.stringify(config, null, 2)}\n`;
  };

  // Validate every destination before copying, pruning, backing up, or writing.
  nextCodex(fs.existsSync(codexPath) ? fs.readFileSync(codexPath, "utf8") : null);
  nextClaude(existingClaudeText);
  const collisions = [];
  for (const destinationRoot of [codexSkills, claudeSkills]) {
    for (const skill of skills) {
      const destination = path.join(destinationRoot, skill.name);
      assertDirectChild(destinationRoot, destination);
      if (isUnmanagedSkill(destination)) collisions.push(destination);
    }
    if (options.prune) {
      for (const name of previousSkillNames.filter((item) => !skillNames.includes(item))) {
        assertDirectChild(destinationRoot, path.join(destinationRoot, name));
      }
    }
  }
  if (collisions.length > 0 && !options.force) {
    fail(`These Skills already exist and were not installed by this package:\n${collisions.map((item) => `  ${item}`).join("\n")}\nRename or remove them, or use --force to move them to ${path.join(stateRoot, "backups")} and install this package's versions.`);
  }

  const union = (left, right) => [...new Set([...left, ...right])].sort();
  const mergedPrints = Object.fromEntries(union(previousMcpNames, serverNames).map((name) => [
    name, union(previousPrints[name] ?? [], nextPrints[name] ?? []),
  ]));
  const writeState = (state) => updateFile(statePath, () => `${JSON.stringify(state, null, 2)}\n`, null, options);

  // Backups and state describe this computer, so keep them out of the project's commits.
  if (project && !options.dryRun && !options.uninstall) {
    fs.mkdirSync(stateRoot, { recursive: true });
    fs.writeFileSync(path.join(stateRoot, ".gitignore"), "*\n", "utf8");
  }
  const location = project ? {} : { targetRoot, paths };

  // Record everything we may own before the first change, so an interrupted
  // installation can be resumed. The final write below narrows it down again.
  if (!options.dryRun) {
    writeState({
      ...previousState,
      package: PACKAGE_ID,
      scope: options.scope,
      ...location,
      skillNames: union(previousSkillNames, skillNames),
      mcpNames: union(previousMcpNames, serverNames),
      mcpFingerprints: mergedPrints,
    });
  }
  for (const skill of skills) {
    installSkill(skill, codexSkills, path.join(backupRoot, "skills", "agents"), options);
    installSkill(skill, claudeSkills, path.join(backupRoot, "skills", "claude"), options);
  }
  pruneSkills(previousSkillNames, skillNames, codexSkills, options);
  pruneSkills(previousSkillNames, skillNames, claudeSkills, options);
  updateFile(codexPath, nextCodex, backupRoot, options);
  updateFile(claudePath, nextClaude, backupRoot, options);
  if (options.uninstall) {
    const kept = Object.keys(parseClaudeConfig(fs.existsSync(claudePath) ? fs.readFileSync(claudePath, "utf8") : null, claudePath).mcpServers)
      .filter((name) => !options.dryRun && previousMcpNames.includes(name));
    for (const name of kept) console.log(`Kept MCP server ${name} in ${claudePath}, because it was edited after installation`);
    if (!options.dryRun) {
      fs.rmSync(statePath, { force: true });
      const rest = fs.readdirSync(stateRoot).filter((name) => name !== ".gitignore");
      if (rest.length === 0) fs.rmSync(stateRoot, { recursive: true, force: true });
      else console.log(`Kept your backups in ${stateRoot}`);
    }
    console.log(`${options.dryRun ? "Would uninstall" : "Uninstalled"} ${previousSkillNames.length} skill(s) and ${previousMcpNames.length} MCP server(s) at ${options.scope} scope: ${targetRoot}`);
    return;
  }
  // Without --prune, removed entries stay installed, so keep them on record.
  const keptSkillNames = options.prune ? [] : previousSkillNames;
  const keptMcpNames = options.prune ? [] : previousMcpNames;
  writeState({
    package: PACKAGE_ID,
    version: readJson(path.join(packageRoot, "package.json")).version,
    scope: options.scope,
    ...location,
    installedAt: new Date().toISOString(),
    skillNames: union(keptSkillNames, skillNames),
    mcpNames: union(keptMcpNames, serverNames),
    mcpFingerprints: { ...Object.fromEntries(keptMcpNames.map((name) => [name, previousPrints[name]])), ...nextPrints },
  });
  console.log(`${options.dryRun ? "Would install" : "Installed"} ${skills.length} skill(s) and ${serverNames.length} MCP server(s) at ${options.scope} scope: ${targetRoot}`);
}

function showHelp() {
  console.log(`AI Agent Config synchronizer

Usage:
  node Scripts/sync.mjs check
  node Scripts/sync.mjs generate [--output PATH]
  node Scripts/sync.mjs install --scope user [--prune] [--force] [--dry-run]
  node Scripts/sync.mjs install --scope project [--project PATH] [--prune] [--force] [--dry-run]
  node Scripts/sync.mjs uninstall --scope user|project [--project PATH] [--dry-run]

Options:
  --home PATH      Override the user profile (primarily for testing)
  --scope SCOPE    Required install or uninstall scope: user or project
  --project PATH   Project root (defaults to the current directory)
  --manifest PATH  Use a different MCP manifest
  --output PATH    Choose generated-output directory
  --prune          Remove previously managed entries no longer in the source
  --force          Move colliding skill folders to .ai-agent-config/backups, then replace them
  --dry-run        Report writes without changing files

User scope honors CLAUDE_CONFIG_DIR and CODEX_HOME unless --home is given.`);
}

try {
  const majorVersion = Number(process.versions.node.split(".")[0]);
  if (majorVersion < 18) fail("Node.js 18 or newer is required");
  const options = parseArguments(process.argv.slice(2));
  if (options.command === "help") {
    showHelp();
  } else {
    const servers = validateManifest(readJson(options.manifest));
    const skills = validateSkills();
    if (options.command === "check") console.log(`Valid: ${skills.length} skill(s), ${Object.keys(servers).length} enabled MCP server(s)`);
    else if (options.command === "generate") generate(servers, options);
    else if (options.command === "uninstall") uninstall(options);
    else install(servers, skills, options);
  }
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
