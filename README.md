# AI Agent Config

Maintain MCP servers and Agent Skills once, then install the same definitions
for Claude Code and Codex. The public Git repository is the source of truth and
can be run directly with Node.js on Windows, macOS, and Linux.

快速閱讀：[Skills 使用指南](#skills-使用指南) · [其他 skills](#其他-skills)

## Install

Run this command from any terminal with Node.js 18 or newer:

```sh
npx --yes github:InternetED/ai-agent-config
```

Like the `skills` installer, this asks where the files should live instead of
silently choosing for you:

| Scope | Skills | Codex MCP | Claude Code MCP |
| --- | --- | --- | --- |
| User | `~/.agents/skills`, `~/.claude/skills` | `~/.codex/config.toml` | `~/.claude.json` |
| Project | `.agents/skills`, `.claude/skills` | `.codex/config.toml` | `.mcp.json` |

For scripts or CI, choose the scope explicitly:

```sh
npx --yes github:InternetED/ai-agent-config --scope user
npx --yes github:InternetED/ai-agent-config --scope project
```

Project scope defaults to the current directory. Use `--project PATH` to target
another project. Restart an agent session that was already open if it does not
detect new Skills immediately.

The installer copies managed Skills and merges managed MCP entries without
replacing unrelated settings. It rejects unmanaged MCP name collisions and
validates configuration and Skill destinations before writing. It creates
backups before changing MCP configuration and stores environment-variable names,
never credentials.

## Skills 使用指南

**不用記住所有 skill。先說清楚目標、目前的未知，以及這次要交付什麼。**
本庫目前 72 個 skills，以 [pstack](https://github.com/cursor/plugins/tree/main/pstack)
為主軸：59 個來自 pstack，13 個補足它沒有的部分。
只有 8 個會常駐在模型的 context，其餘要點名才會載入。名稱連結指向各自的完整使用規則。

### 從 `/poteto-mode` 開始

**非瑣碎的工程任務，先輸入 `/poteto-mode`，再寫目標與怎樣算完成。** 它會挑選對應的
playbook（修錯、功能、重構、效能、原型、調查等），並在需要時執行其他 pstack skills。

```mermaid
flowchart TD
    A[現在卡在哪裡？] --> B[需求或取捨不清楚]
    A --> C[知道要做什麼，或程式異常]
    A --> D[已有成果，想檢查]
    A --> E[不知道用哪個]
    B --> F[ed-brainstorm：收斂成決策]
    F --> C
    C --> G[poteto-mode：選 playbook、實作、驗證]
    D --> H[interrogate：找出能實際重現的問題]
    D --> I[code-review：對照標準與規格]
    E --> J[poteto-help：建議 skill 與提示詞]
```

- **小而明確的修改**：直接說，不必啟動任何 skill。
- **大型功能**：`/ed-brainstorm` 收斂需求 → `/poteto-mode` 先寫多階段計畫，再逐項實作。
- **計畫想被挑戰**：`grilling` 會持續追問，直到假設都攤開。
- **需要明確點名**：pstack 都不會自動啟動，請自己輸入 `/名稱`（Codex 用 `$名稱`）。
- **模型分工**：Claude Code 可先跑一次 `/setup-pstack`，選擇各角色的模型與推理預算。多代理流程會用較多 token。
- **不會自行推送**：未經你在該任務中要求，不 push、不開 PR、不合併。這是本庫加在
  [HARNESS.md](Skills/poteto-mode/HARNESS.md) 的規則，與上游預設不同。

### 怎麼提出請求

不必依賴特定客戶端的斜線指令；可以直接說「使用 `skill-name`，幫我……」。
是否支援 `/skill-name` 及如何載入，以客戶端為準。不要只給 skill 名稱而省略目標：

```text
使用 ed-brainstorm。
目標：新增團隊通知功能。
未知：還沒決定通知誰、何時通知。
這次交付：釐清需求與決策，不要實作。
```

```text
/poteto-mode 新增「全部標為已讀」。
已知：需求已定案，沿用現有權限與資料存取方式。
完成條件：重新整理後仍是已讀，並附上實際執行的證據。不要提交。
```

```text
/poteto-mode 標為已讀後重新整理，狀態又變成未讀。
先重現，再找出根因、修復並驗證，不要只繞過畫面上的症狀。
```

### pstack 常用 skills

| Skill | 使用場景 |
| --- | --- |
| [poteto-mode](Skills/poteto-mode/SKILL.md) | 任何非瑣碎任務的主入口 |
| [poteto-help](Skills/poteto-help/SKILL.md) | 不確定該用哪個 pstack skill；內含完整清單 |
| [setup-pstack](Skills/setup-pstack/SKILL.md) | 設定各角色的模型與推理預算（Claude Code） |
| [how](Skills/how/SKILL.md)／[why](Skills/why/SKILL.md)／[teach](Skills/teach/SKILL.md) | 程式如何運作／為何這樣設計／完整講懂一個主題 |
| [architect](Skills/architect/SKILL.md) | 寫程式前先定型別、介面與模組形狀 |
| [arena](Skills/arena/SKILL.md)／[swarm](Skills/swarm/SKILL.md) | 多個代理做同一題再擇優／分工平行處理 |
| [interrogate](Skills/interrogate/SKILL.md)／[blast-radius](Skills/blast-radius/SKILL.md) | 找出改動中可重現的問題／改動會波及哪裡 |
| [tdd](Skills/tdd/SKILL.md) | 有便宜的測試路徑時，先寫失敗測試再修錯 |
| [figure-it-out](Skills/figure-it-out/SKILL.md)／[show-me-your-work](Skills/show-me-your-work/SKILL.md) | 大型或無人看管的工作／留下可稽核的決策紀錄 |
| [create-verification-skill](Skills/create-verification-skill/SKILL.md) | 為專案產生能實際操作 app 的驗證 skill |
| [recall](Skills/recall/SKILL.md)／[ketchup](Skills/ketchup/SKILL.md) | 找回近期工作脈絡／整理這段對話的進展與待決事項 |
| [reflect](Skills/reflect/SKILL.md)／[correct](Skills/correct/SKILL.md) | 把這次教訓寫進 skill／讓重複的錯誤無法再發生 |
| [unslop](Skills/unslop/SKILL.md)／[technical-writing](Skills/technical-writing/SKILL.md)／[bro](Skills/bro/SKILL.md) | 去除 AI 腔／技術文件標準／用白話重講上一則 |

24 個 `principle-*` 是單一原則，由 `poteto-mode` 視需要讀取，通常不必自己呼叫。
被移除的 32 個 skills 與替代方式見
[匯入稽核](Documentation~/Skill-Audit-2026-12-29-pstack.md)。

### 其他 skills

| Skill | 使用場景 | 啟動 |
| --- | --- | --- |
| [grilling](Skills/grilling/SKILL.md) | 追問計畫、觀點與假設；不寫檔、不實作 | 自動 |
| [code-review](Skills/code-review/SKILL.md) | 對照 repo 標準與原規格審查 diff | 自動 |
| [ce-commit](Skills/ce-commit/SKILL.md) | 建立本地 commit；不 push、不開 PR | 自動 |
| [frontend-design](Skills/frontend-design/SKILL.md) | 網頁 UI 的視覺方向、排版與互動 | 自動 |
| [agent-browser](Skills/agent-browser/SKILL.md) | 操作網站、截圖與瀏覽器 QA；CLI 需另行安裝 | 自動 |
| [writing-for-agents](Skills/writing-for-agents/SKILL.md) | 編寫 skills、`AGENTS.md` 等代理文件 | 自動 |
| [ed-brainstorm](Skills/ed-brainstorm/SKILL.md) | 將模糊構想收斂成決策摘要 | 點名 |
| [security-review](Skills/security-review/SKILL.md) | 檢查權限、輸入、秘密等安全風險 | 點名 |
| [find-skills](Skills/find-skills/SKILL.md) | 搜尋、評估並安裝外部 skills | 點名 |
| [manage-ai-agent-config](Skills/manage-ai-agent-config/SKILL.md) | 維護本庫的 Skills、MCP 定義與來源 | 點名 |
| [rtk](Skills/rtk/SKILL.md) | 設定、檢查或移除 RTK 輸出壓縮 | 點名 |

### 遊戲開發（Unity）

| Skill | 使用場景／交付 | 邊界：什麼時候不要用 |
| --- | --- | --- |
| [codegraph](Skills/codegraph/SKILL.md) | 開始處理尚無 `.codegraph/` 的 Git 專案時，自動建立 CodeGraph 索引 | 不索引非 Git 資料夾、沒有程式碼的專案，或已聲明不使用的專案 |
| [unity-dev](Skills/unity-dev/SKILL.md) | 讓 Unity 變更真正落地：守住 `.meta`／序列化資料，依「編譯 → Console → 測試 → Play 觀察 → 可計數的人工確認」驗證；按需載入子系統陷阱、2D 世界（Sprite、排序、Tilemap、2D 物理、像素鏡頭、2D 光）、UI（uGUI／UI Toolkit、字型、手機版面）、效能量測、手感／原型／試玩參考 | 不重述 `unity` CLI 或 pipeline MCP 指令語法（看 `--help` 或官方 `unity-pipeline` skill）；根因未知先用 `/poteto-mode` |

要確認玩家能否自己找路、失敗後繼續玩，或主動進入下一輪時，使用 `unity-dev` 的
[關卡與核心循環驗證](Skills/unity-dev/references/feel-and-playtest.md#level-and-core-loop-validation)。

要驗收出貨版本時，使用 `unity-dev` 的[真機 QA 與發行參考](Skills/unity-dev/references/release-and-device-qa.md)，
以實際發行候選版驗證全新安裝、升級保留存檔與中斷後恢復；Editor 通過不等於可出貨。

需要 2D 角色動畫時，可另外安裝選用的外部 plugin [agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge)
產圖；它不隨本庫安裝，也不收錄在 `Skills/`。在 Unity 專案目錄執行：

```sh
claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills
claude plugin install agent-sprite-forge@agent-sprite-forge --scope project
```

它需要 Python（`numpy`、`Pillow`、`scipy`）與能產圖的來源，例如已登入的 Codex CLI；會消耗該服務的額度，
設定了供應商 API key 時則會直接付費。產出的 PNG＋JSON 用 `unity-dev` 的
[Flipbook 匯入參考](Skills/unity-dev/references/flipbook-import.md)轉成 Sprite 與 AnimationClip。

只收一個 Unity skill 是刻意的：338 項遊戲開發清單中，引擎通用知識代理本來就會，
工作室流程型 skills 綁定其他專案的 hooks 與文件結構。取捨紀錄見
`Documentation~/Skill-Audit-2026-12-11-gamedev.md`。

## Source of truth

- `Skills/` contains portable Agent Skills. Each direct child is one Skill.
- `Config/mcp.servers.json` contains vendor-neutral MCP definitions.
- `Scripts/sync.mjs` validates, generates, and installs both client formats.

The package includes 72 Skills: the pstack engineering workflow, a few review,
browser, and writing Skills, Unity game development (`unity-dev`), per-project
CodeGraph indexing (`codegraph`), and optional RTK integration guidance.
It does not use a Codex plugin manifest or plugin installation lifecycle.

All 72 Skills have provenance in `upstreams.lock.json`: source repository, exact
upstream directory and commit for imports, or local origin for original Skills.
Update policy distinguishes automatic refresh, manual reconciliation, and local
maintenance. `npm run skill-health` enforces complete, unique source coverage.
See `Documentation~/Maintaining.md` for the source registry and update procedure.

`find-skills` searches for additional skills; use `poteto-help` to select workflows
already bundled here. Its source pin is recorded in `upstreams.lock.json`; MIT
attribution is in `THIRD_PARTY_NOTICES.md` and local routing metadata lives in
`overlays/find-skills/frontmatter.yaml`. The standalone Vercel and Anthropic
imports are not refreshed by `npm run upstreams`; their pins and update policies
are recorded in `upstreams.lock.json`. Project installs made with `npx skills add` live
in ignored `.agents/skills/` and `.claude/skills/` directories; `skills-lock.json`
records the CLI installation for restoration with `npx skills experimental_install`.

`agent-browser` points to version-matched workflows served by the separate
agent-browser CLI (`agent-browser skills get core`). Adding this Skill does not
install that CLI or its browser runtime; see the upstream installation instructions
at https://github.com/vercel-labs/agent-browser before using browser commands.

### CodeGraph：每個專案的程式碼索引

安裝本套件會同時設定 [CodeGraph](https://github.com/colbymchenry/codegraph)
MCP server（固定版本、server 關閉遙測）與 `codegraph` Skill。要涵蓋這台電腦的所有專案，
請用 user scope 安裝一次：

```sh
npx --yes github:InternetED/ai-agent-config --scope user
```

- **每台電腦一次**：上述安裝，之後重啟 Claude Code／Codex。
- **每個專案（含每個 worktree）一次**：建立 `.codegraph/` 索引。Skill 會要求代理在
  缺少索引時自動執行；這是代理指引，不是強制 hook。也可以自己在專案根目錄執行：

  ```sh
  npx -y @colbymchenry/codegraph@1.6.7 init --yes --local-only
  ```

- 索引只留在本機、不進 Git；MCP server 執行期間會自動同步。
- 遙測關閉只涵蓋 MCP server；`init` 等 CLI 指令預設仍會送出匿名使用統計，
  可設定環境變數 `CODEGRAPH_TELEMETRY=0` 全面關閉。
- 某專案不想使用時，在其 `CLAUDE.md`／`AGENTS.md` 寫明不要使用 CodeGraph。
- 若曾執行 `codegraph install` 或自行加入同名 MCP，安裝會因名稱衝突而中止；
  請先移除既有的 `codegraph` MCP 設定再重試。

### Optional RTK integration

RTK is disabled by default. The bundled, explicitly invoked `rtk` Skill provides
setup/removal guidance; copying it does not install a binary or activate hooks.
Install [rtk-ai/rtk](https://github.com/rtk-ai/rtk/blob/develop/INSTALL.md)
separately, then choose the agent and scope:

```sh
# Preview first
npx --yes github:InternetED/ai-agent-config --scope project --rtk both --dry-run
# Enable for this project
npx --yes github:InternetED/ai-agent-config --scope project --rtk both
# Automatic Claude Code Bash integration across projects
npx --yes github:InternetED/ai-agent-config --scope user --rtk claude
```

Use `--rtk codex` for Codex alone. The installer checks the binary and required
init options before package writes, then delegates to native RTK initialization.
It does not download/upgrade RTK or trust custom filters. Restart selected agents.

With verified RTK 0.49.0, project Claude setup adds prompt instructions without a
global hook; Codex uses `AGENTS.md` plus `RTK.md` without a hook. User Claude setup
registers a native Bash rewrite hook and preserves unrelated settings/hooks.
Hook behavior can change with upstream versions. Built-in Read/Grep/Glob tools
are not routed through a Bash hook. User Claude config respects RTK's
`CLAUDE_CONFIG_DIR` override; other locations are determined by native RTK.

RTK initialization is separate from Skills/MCP installation: a later RTK failure
returns nonzero but does not roll back an already successful package install.
Without `--rtk`, RTK is neither checked nor initialized. Omitting the flag on a
later install does **not** disable an existing integration. To remove it, use
`rtk init --uninstall` (Claude) or `rtk init --codex --uninstall` from the project;
add `--global` for user scope. Review the installed version's `init --help` first.
Unity menu and direct `sync.mjs` installs do not initialize RTK; use the CLI opt-in.

### Optional project-local SkillSpector scanner

[NVIDIA SkillSpector](https://github.com/NVIDIA/skillspector) is a Python security
scanner, not an agent Skill. From this repository checkout, install
[uv](https://docs.astral.sh/uv/getting-started/installation/) and Git, then run:

```sh
npm run skillspector:install
npm run skillspector -- --version
npm run skillspector:scan
# Scan one Skill independently:
npm run skillspector -- scan Skills/security-review --no-llm
```

The install command creates `.venv-skillspector/` with Python 3.12 (uv downloads
Python if needed) and installs the upstream commit pinned in
`requirements-skillspector.txt`. The environment is ignored by Git and excluded
from package distribution; no global CLI, MCP server, hooks, or CI gate is
enabled. Other contributors must run the install command themselves. The normal
Skills/MCP installer does not install SkillSpector.

`skillspector:scan` scans `Skills/` recursively with LLM analysis disabled, so no
LLM API key is required and skill content is not sent to an LLM. Static dependency
checks may still query OSV.dev; `--no-llm` is not an offline guarantee. To export
JSON, append `-- --format json --output <existing-directory>/report.json`.

Recursive scans enforce aggregate safety limits. The initial SkillSpector 2.12.0
scan, before the MCP builder removal, covered 32 of 48 skills and reported 16
omitted. A partial report is not full coverage: scan individual Skill directories
to cover omitted entries. Review execution status and findings rather than only
the exit code; risk findings and incomplete scans can return nonzero. Static
findings require contextual review and do not prove a vulnerability or safety.

### Selected Anthropic skill

| Skill | Gap filled | Existing workflow boundary |
| --- | --- | --- |
| `frontend-design` | Visual direction, typography, layout, and UI critique | The Prototype playbook in `poteto-mode` explores UI/state; `agent-browser` automates browser interaction. |

The frontend-design Skill and its Apache-2.0 license are bundled. Durable frontend
routing adaptations live under `overlays/frontend-design/`. Public upstream CLI
installs/restores do not apply that local overlay; use this package’s installer
for its adapted Skill.

`skill-creator` was evaluated but is not included: its review generator embeds
unescaped JSON in a script element. A harmless browser smoke confirmed that
`</script><script>…` in eval metadata executes JavaScript in the review page
at the pinned upstream revision. Existing authoring guidance remains in
`writing-for-agents`; adopting this evaluator requires a separately reviewed fix.

Selection excludes `webapp-testing` (overlaps the browser workflow),
`doc-coauthoring` (overlaps existing specification/writing workflows),
Claude-specific onboarding/API guidance, brand/communications/art presets, and
document-format Skills (`docx`, `pdf`, `pptx`, `xlsx`) with proprietary licenses.
The document-format Skills are not bundled or redistributed.

## Update

Run the installation command again to use the current `main` branch. Pin a
release when reproducibility matters:

```sh
npx --yes github:InternetED/ai-agent-config#v0.13.1
```

Releases are automated by GitHub Actions: after a `main` merge passes validation,
a new stable `package.json` version creates a matching Git tag and GitHub Release
from its changelog section. Already published versions are skipped. This is
GitHub-backed npx distribution, not npm registry publishing.

Imported upstream versions are pinned in `upstreams.lock.json`. Maintainers can
preview or apply upstream changes with:

```sh
npm run upstreams
npm run upstreams -- --apply
```

Local Skills, such as `ed-brainstorm`, `manage-ai-agent-config`, `security-review`, and
`unity-dev`, are protected from upstream overwrites. Durable
edits to upstream-synced skills live under `overlays/` and are re-applied after
`--apply`. Updates validate the staged result before replacing repository inputs.
To also install, pass `--apply --install --scope user` or
`--apply --install --scope project [--project PATH]`; scope is never implicit.
Ownership and correction-driven growth are in Maintaining.

## Optional Unity installation

The repository remains compatible with Unity Package Manager and OpenUPM. After
adding `com.interneted.ai-agent-config`, choose one of these Unity menu actions:

```text
Tools > AI Agent Config > Install > User Scope
Tools > AI Agent Config > Install > Project Scope
```

Unity never selects or installs a scope automatically. See
[Documentation~/OpenUPM.md](Documentation~/OpenUPM.md) for publishing details.

## Maintain the repository

Read [Documentation~/Maintaining.md](Documentation~/Maintaining.md) before
adding a Skill or MCP server. Then run:

```sh
npm run check
npm run skill-health   # quiet when healthy; also part of npm test
npm test
npm pack --dry-run
```

Maintainer event checklists (post-upstream re-audit, prune criteria, empty MCP
catalog note) live in [Documentation~/Maintaining.md](Documentation~/Maintaining.md).

Release tags use semantic versions and must match `package.json`.
