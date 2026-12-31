import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const upstream = process.argv[2];
if (!upstream) throw new Error('Usage: node Scripts/test-triggers.mjs <elemental-agent-skills checkout>');
const pin = JSON.parse(fs.readFileSync(path.join(root, 'upstreams.lock.json'))).sources['elemental-agent-skills'].commit;
const skills = path.join(root, 'Skills');
const P = 'design-principles', G = 'project-goals', E = 'empirical-research';
const names = [P, G, E];
const endings = new Map(names.map(name => [name,
  fs.readFileSync(path.join(skills, name, 'SKILL.md'), 'utf8').trim().split('\n').at(-1).slice(-50),
]));
const cases = [
  [P, false, '照片備份產品遇到速度和資料安全衝突時，依專案既有取捨規則該優先哪一邊？'],
  [G, false, '整理這個專案目前的成功指標、基準、目標值和不得退步的條件。'],
  [E, false, '我們該不該改用伺服器產生縮圖？請根據現有證據判斷是否採用。'],
  [null, false, '把「備份完成」翻譯成英文。'],
  [E, true, '評估是否引入第三方雲端縮圖服務，先別實作。'],
  [null, true, '修正這段文案的錯字：「備份己完成」。'],
  [P, true, '團隊卡住了：想讓同步更快，又怕漏存。照我們一貫做法，哪邊該讓步？'],
  [E, true, '評估是否為 Unity 相簿遊戲導入第三方雲端存檔 SDK，先不要實作。'],
  [null, false, '把電商收據上的 USD 12.50 改寫成繁體中文金額。'],
];
const commands = {
  claude: 'claude -p --setting-sources project --strict-mcp-config --no-session-persistence --verbose --output-format stream-json --tools Read,Skill,Glob,Grep --allowedTools Read,Skill,Glob,Grep',
  codex: 'codex exec --ephemeral --no-read-memories --no-subagents --skip-git-repo-check --sandbox read-only --json -',
};

// Only successful calls count. Ignore prose, directory listings and failed tool requests.
function score(client, output) {
  const pending = new Map(), loaded = new Set();
  let complete = false, harness = false;
  for (const line of output.trim().split(/\r?\n/)) {
    const event = JSON.parse(line);
    if (client === 'claude') {
      if (event.type === 'result') complete = event.subtype === 'success' && !event.is_error;
      for (const block of event.message?.content ?? []) {
        if (block.type === 'tool_use' && block.name === 'Skill') pending.set(block.id, { name: block.input.skill, invoked: true });
        if (block.type === 'tool_use' && block.name === 'Read') {
          const parts = block.input.file_path.split(/[\\/]/);
          if (parts.at(-1) === 'SKILL.md') pending.set(block.id, { name: parts.at(-2) });
          if (parts.slice(-2).join('/') === 'poteto-mode/HARNESS.md') pending.set(block.id, { harness: true });
        }
        if (block.type === 'tool_result' && !block.is_error) {
          const call = pending.get(block.tool_use_id);
          if (!call) continue;
          const text = typeof block.content === 'string' ? block.content : block.content.map(b => b.text).join('\n');
          if (call.harness && text.includes('## Project decisions')) harness = true;
          if (endings.has(call.name) && (call.invoked || (text.includes(`name: ${call.name}`) && text.includes(endings.get(call.name))))) loaded.add(call.name);
        }
      }
    } else {
      if (event.type === 'turn.completed') complete = true;
      const item = event.item;
      if (event.type !== 'item.completed' || item.type !== 'command_execution' || item.exit_code !== 0) continue;
      if (item.command.includes('HARNESS.md') && item.aggregated_output.includes('## Project decisions')) harness = true;
      for (const name of names) {
        if (item.command.replaceAll('\\', '/').includes(`${name}/SKILL.md`) &&
            item.aggregated_output.includes(`name: ${name}`) && item.aggregated_output.includes(endings.get(name))) loaded.add(name);
      }
    }
  }
  if (!complete) throw new Error('No successful final event');
  return { loaded: [...loaded], harness };
}

async function trial(client, index, cwd) {
  const [expected, routed, query] = cases[index];
  const prefix = routed ? (client === 'claude' ? '/poteto-mode ' : '$poteto-mode ') : '';
  const output = await new Promise((resolve, reject) => {
    const child = spawn(commands[client], { cwd, shell: true, timeout: 180000 });
    let stdout = '', stderr = '';
    child.stdout.setEncoding('utf8').on('data', data => stdout += data);
    child.stderr.setEncoding('utf8').on('data', data => stderr += data);
    child.on('error', reject);
    child.on('close', code => code === 0 ? resolve(stdout) : reject(new Error(`exit ${code}: ${stderr.slice(-300)}`)));
    child.stdin.end(`${prefix}${query} 僅唯讀，簡短回答。`);
  });
  const { loaded, harness } = score(client, output);
  const hit = expected ? loaded.includes(expected) : loaded.length === 0;
  const chain = expected !== E || loaded.length === names.length;
  console.log(client, index + 1, hit && chain ? 'PASS' : 'MISS', loaded.join(',') || '-', harness ? 'harness observed' : '');
  return { expected, hit, chain };
}

const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-routing-'));
try {
  for (const file of ['PRINCIPLES.md', 'GOALS.md', 'research/2026-01-20-server-side-thumbnails.md']) {
    const dest = path.join(cwd, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, execFileSync('git', ['-C', upstream, 'show', `${pin}:examples/photo-backup-app/${file}`]));
  }
  for (const dir of ['.claude', '.agents']) fs.cpSync(skills, path.join(cwd, dir, 'skills'), { recursive: true });
  for (const client of Object.keys(commands)) {
    const results = [];
    for (let start = 0; start < cases.length; start += 3) {
      await Promise.all(cases.slice(start, start + 3).map(async (_, offset) => {
        const index = start + offset;
        try {
          results.push(await trial(client, index, cwd));
        } catch (error) {
          console.error(client, index + 1, 'ERROR', error.message);
          process.exitCode = 2;
        }
      }));
    }
    const positives = results.filter(r => r.expected), negatives = results.filter(r => !r.expected);
    const decisions = positives.filter(r => r.expected === E);
    console.log(client, `entry ${positives.filter(r => r.hit).length}/${positives.length}, three skills ${decisions.filter(r => r.chain).length}/${decisions.length}, false positives ${negatives.filter(r => !r.hit).length}/${negatives.length}`);
    if (results.some(r => !r.hit || !r.chain)) process.exitCode ||= 1;
  }
} finally {
  fs.rmSync(cwd, { recursive: true, force: true });
}
