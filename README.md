# AI Agent Config

Maintain MCP servers and Agent Skills once, then install the same definitions
for Claude Code and Codex. The public Git repository is the source of truth and
can be run directly with Node.js on Windows, macOS, and Linux.

[快速上手](#快速上手) · [完整 skills 清單](#完整-skills-清單) · [Unity](#遊戲開發unity) · [Install](#install) · [Update](#update)

## Quick start (English)

Skills for Claude Code and Codex, built around
[pstack](https://github.com/cursor/plugins/tree/main/pstack). The Skills are in English;
the guide below is in Traditional Chinese.

1. With Node.js 18+ and Git installed, run
   `npx --yes --allow-git=root github:InternetED/ai-agent-config` and choose user or
   project scope.
2. Restart Claude Code or Codex.
3. Start a task with `/poteto-mode <goal and how you know it is done>`. In Codex, type
   `$poteto-mode`. It picks a workflow and runs the other Skills it needs.
4. Not sure which Skill fits? `/poteto-help <your situation>`.

Nothing is pushed, opened as a PR, or merged unless you ask. See [Install](#install) for
what changes on disk and [Uninstall](#uninstall) for how to remove it.

## 快速上手

1. **安裝**（需要 Node.js 18 以上和 Git），依提示選擇 user 或 project scope：

   ```sh
   npx --yes --allow-git=root github:InternetED/ai-agent-config
   ```

   npm 12 起預設不執行 GitHub 來源的套件，所以要加 `--allow-git=root`；它只允許你指定的這一個套件。

2. **重開** Claude Code 或 Codex。安裝時也會加入 [CodeGraph](#codegraph每個專案的程式碼索引) MCP：
   代理第一次在某個 Git 專案工作時，會替它建立只留在本機的索引。
3. **拿一個小任務試跑**，寫下目標和完成條件：

   ```text
   /poteto-mode 標為已讀後重新整理，狀態又變成未讀。
   先重現，再修正根因。完成條件：重新整理後仍是已讀，並附上執行證據。
   ```

`/poteto-mode` 是主入口。它會挑選對應的流程（修錯、功能、重構、效能、調查等），
並在需要時執行其他 skills，所以不用自己排順序。小而明確的修改直接說就好，不必用任何 skill。

### 照情境複製

把 `<…>` 換成你的內容。Codex 請把開頭的 `/` 改成 `$`。
Codex 0.176 起預設只給模型看 skill 名稱、不看用途說明，所以在 Codex 最好直接點名；
想恢復的話，在 `~/.codex/config.toml` 的 `[features]` 加上 `omit_skill_descriptions = false`。

| 我想要… | 輸入 |
| --- | --- |
| 釐清還很模糊的想法 | `/ed-brainstorm <想法>。先不要實作。` |
| 修 bug | `/poteto-mode <症狀>。先重現，再修正並驗證。` |
| 做新功能 | `/poteto-mode 新增 <行為>。完成條件：<怎樣算完成>。` |
| 規劃大型功能 | `/poteto-mode 把 <需求> 寫成多階段計畫，每階段都要能驗證。先不要實作。` |
| 重構 | `/poteto-mode 把 <程式碼> 整理成 <目標>，行為不變，並證明前後一致。` |
| 改善效能 | `/poteto-mode <操作> 要 <時間>。找出量測到的原因，修正後給我前後數字。` |
| 看懂程式 | `/how <子系統> 怎麼運作？` |
| 知道當初為何這樣寫 | `/why <設計或數值> 為什麼是這樣？` |
| 找出改動裡的真問題 | `/interrogate 這個分支。先不要修改。` |
| 對照規範和規格審查（不是找 bug） | `/spec-review 這個分支` |
| 建立本地 commit | `/ce-commit` |
| 接回之前的工作 | `/recall 我上週在 <主題> 的進度` |
| 不知道該用哪個 | `/poteto-help <你的情況>` |

### 先知道這四件事

- **多數 skills 要點名**：75 個裡有 11 個允許自動啟動，其餘需點名或由流程讀取。
  換新任務時，請重新輸入 `/poteto-mode`。
- **不會自行推送**：你沒有在該任務中要求，就不會 push、開 PR 或合併。這是本庫加在
  [HARNESS.md](Skills/poteto-mode/HARNESS.md) 的規則，與 pstack 上游不同。
- **會多用 token**：pstack 會啟動多個代理。Claude Code 可以執行一次 `/setup-pstack`，
  調整各角色的模型與推理預算；Codex 不適用。
- **pstack 原本為 Cursor 設計**：少數步驟依賴 Cursor 專屬功能，在這裡會略過並註明。

### 重大決策：先驗證方案，再驗收成果

`/poteto-mode` 仍是入口。新專案先用 `design-principles` 釐清衝突時如何取捨，用 `project-goals` 定義指標、基準、目標、不能退步的條件與量測方法。原則和專案目標由你核准，各專案分別維護 `PRINCIPLES.md` 和 `GOALS.md`（根目錄或 `docs/`），不用在技能庫複製一份。

重大功能、架構選型、新依賴、大型重構與效能優化，先用 `empirical-research` 比較現況與候選方案，做小型驗證並嘗試推翻結論。採用原案或已驗證的修正版才進入獲授權的實作；否決就停，關鍵取捨無法判定才問你。一般修錯和小改動直接走原流程。

單純詢問優先順序時，只套用 `design-principles`。若原則衝突，提出一句修訂建議交你核准。重大決策預設簡報裁決、證據、風險與翻案條件；沒有實際統計檢驗時只報觀察值，不宣稱差異顯著或兩者等效。

```text
/poteto-mode 評估是否加入每日任務。對照專案原則、留存目標與玩家負擔，先不要實作。
```

實作後仍須驗證成品，以相同方法比較前後數據與限制條件。缺少證據就標示未驗證。研究結論預設留在回覆，只有獲授權且值得保留的決策才寫入 `docs/research/`。

**實測觸發率**（選用，會消耗兩個 CLI 的額度）：將 [elemental-agent-skills](https://github.com/frankchu91/elemental-agent-skills) 檢出至 `upstreams.lock.json` 指定版本，登入 Claude Code 與 Codex 後執行 `node Scripts/test-triggers.mjs <該儲存庫路徑>`。每個客戶端各跑 9 個唯讀工作階段，使用暫存專案，不安裝到使用者環境。分開計算入口命中、三技能載入和小任務誤觸發；不是回答品質評分，也不隨 `npm test` 執行。

### `/poteto-mode` 會自動調用哪些 skills

它先依任務挑流程，步驟需要某個 skill 時再讀取，不用另外輸入：

| 任務 | 流程中可能用到 |
| --- | --- |
| 修 bug | [why](Skills/why/SKILL.md) 查歷史；跨函式時用 [architect](Skills/architect/SKILL.md)；測試成本低時用 [tdd](Skills/tdd/SKILL.md)；需要時用 [interrogate](Skills/interrogate/SKILL.md) |
| 做新功能 | [architect](Skills/architect/SKILL.md) 定結構；有多種合理做法時用 [arena](Skills/arena/SKILL.md)；設計有爭議時用 [interrogate](Skills/interrogate/SKILL.md) |
| 重構 | 跨函式時用 [architect](Skills/architect/SKILL.md)；規模大時改用 [figure-it-out](Skills/figure-it-out/SKILL.md) |
| 改善效能 | [benchmark-checklist](Skills/benchmark-checklist/SKILL.md) 檢查量測數字；跨函式時用 [architect](Skills/architect/SKILL.md) |
| 調查問題 | 追問設計原因時用 [why](Skills/why/SKILL.md)；回覆用 [unslop](Skills/unslop/SKILL.md) |
| 任何任務 | 寫文字用 [unslop](Skills/unslop/SKILL.md)，技術文件用 [technical-writing](Skills/technical-writing/SKILL.md)，平行分工用 [swarm](Skills/swarm/SKILL.md)，長時間工作用 [show-me-your-work](Skills/show-me-your-work/SKILL.md)，送審前用 [no-comments](Skills/no-comments/SKILL.md)，並視需要讀取 `principle-*` |

以下常用 skills 不在它的流程裡，需要時請自己輸入：`/ed-brainstorm`、`/how`、`/teach`、`/sharpen`、
`/blast-radius`、`/security-pass`、`/recall`、`/reflect`、`/setup-pstack`。

是否調用由模型判斷。一定要用某個 skill 時，直接寫進提示詞：

```text
/poteto-mode 新增匯出功能，完成後用 /interrogate 檢查。
```

## 完整 skills 清單

共 75 個：59 個來自 [pstack](https://github.com/cursor/plugins/tree/main/pstack)，
16 個補足它沒有的部分。不必背，需要時再查。名稱連結到各自的完整規則。

### 允許自動啟動（11 個）

| Skill | 用途 |
| --- | --- |
| [design-principles](Skills/design-principles/SKILL.md) | 建立與套用專案取捨原則 |
| [project-goals](Skills/project-goals/SKILL.md) | 定義專案與子系統目標，量測成果與限制條件 |
| [empirical-research](Skills/empirical-research/SKILL.md) | 正式實作前以證據驗證方案、挑戰結論 |
| [grilling](Skills/grilling/SKILL.md) | 持續追問計畫與假設；不寫檔、不實作 |
| [spec-review](Skills/spec-review/SKILL.md) | 對照 repo 規範與原規格審查改動；不是找 bug |
| [ce-commit](Skills/ce-commit/SKILL.md) | 建立本地 commit；不 push、不開 PR |
| [frontend-design](Skills/frontend-design/SKILL.md) | 網頁 UI 的視覺方向、排版與互動 |
| [agent-browser](Skills/agent-browser/SKILL.md) | 操作網站、截圖與瀏覽器 QA；CLI 需另行安裝 |
| [writing-for-agents](Skills/writing-for-agents/SKILL.md) | 編寫 skills、`AGENTS.md` 等給代理看的文件 |
| [codegraph](Skills/codegraph/SKILL.md) | 替尚無索引的 Git 專案建立 CodeGraph 索引 |
| [unity-dev](Skills/unity-dev/SKILL.md) | Unity 開發與驗證，見[下方說明](#遊戲開發unity) |

### 點名使用：pstack

**入口與設定**

| Skill | 用途 |
| --- | --- |
| [poteto-mode](Skills/poteto-mode/SKILL.md) | 非瑣碎任務的主入口 |
| [poteto-help](Skills/poteto-help/SKILL.md) | 依情況建議 skill 與提示詞 |
| [setup-pstack](Skills/setup-pstack/SKILL.md) | 設定各角色的模型與推理預算（Claude Code） |
| [automate-me](Skills/automate-me/SKILL.md) | 把你的工作習慣整理成個人專屬的 mode skill |

**動手前：說清楚、看懂、設計**

| Skill | 用途 |
| --- | --- |
| [in-your-own-words](Skills/in-your-own-words/SKILL.md) | 讓代理重述你的目標，確認沒有誤解 |
| [sharpen](Skills/sharpen/SKILL.md) | 把提示詞改寫得更深入，而不是更大 |
| [reframe](Skills/reframe/SKILL.md) | 找出領域的專業用語，再用它重寫你的描述 |
| [how](Skills/how/SKILL.md) | 程式怎麼運作、新程式該放哪裡 |
| [why](Skills/why/SKILL.md) | 當初為什麼這樣設計，附出處 |
| [teach](Skills/teach/SKILL.md) | 用白話把一個主題或改動完整講懂 |
| [architect](Skills/architect/SKILL.md) | 寫程式前先定型別、介面與模組結構 |

**執行與多代理**

| Skill | 用途 |
| --- | --- |
| [figure-it-out](Skills/figure-it-out/SKILL.md) | 大型遷移，或沒有現成流程可套用的工作 |
| [swarm](Skills/swarm/SKILL.md) | 分工給多個代理平行處理，彙整成一份報告 |
| [arena](Skills/arena/SKILL.md) | 多個代理做同一題，擇優後融合 |
| [tdd](Skills/tdd/SKILL.md) | 測試成本低時，先寫會失敗的測試再修 |
| [typescript-best-practices](Skills/typescript-best-practices/SKILL.md) | 讀寫 `.ts`／`.tsx` 的準則 |
| [show-me-your-work](Skills/show-me-your-work/SKILL.md) | 長時間或無人看管的工作，留下決策紀錄 |

**審查與驗證**

| Skill | 用途 |
| --- | --- |
| [interrogate](Skills/interrogate/SKILL.md) | 用對抗式審查找出改動或設計的問題 |
| [blast-radius](Skills/blast-radius/SKILL.md) | 改動可能弄壞哪些其他地方 |
| [no-comments](Skills/no-comments/SKILL.md) | 審查並清理程式碼註解 |
| [benchmark-checklist](Skills/benchmark-checklist/SKILL.md) | 採信或回報效能數字前的檢查 |
| [create-verification-skill](Skills/create-verification-skill/SKILL.md) | 產生能像使用者一樣操作 app 的驗證 skill |
| [maintain-verification-skill](Skills/maintain-verification-skill/SKILL.md) | 讓上述驗證 skill 跟上程式變動 |
| [create-formal-verification-skill](Skills/create-formal-verification-skill/SKILL.md) | 產生形式驗證 skill，用於出錯代價高、測試難涵蓋的程式 |
| [maintain-formal-verification-skill](Skills/maintain-formal-verification-skill/SKILL.md) | 程式改動後，更新形式驗證 |
| [statechart](Skills/statechart/SKILL.md) | 檢查 TLA+ 模型或 Lean 4 證明，並畫成圖 |

**進度、寫作與改進**

| Skill | 用途 |
| --- | --- |
| [recall](Skills/recall/SKILL.md) | 從對話紀錄與現況找回工作脈絡 |
| [ketchup](Skills/ketchup/SKILL.md) | 整理你上次發言後的進展與待決事項 |
| [ketchup-video](Skills/ketchup-video/SKILL.md) | 同上，另附有字幕的短影片 |
| [bro](Skills/bro/SKILL.md) | 用白話重講上一則回覆 |
| [unslop](Skills/unslop/SKILL.md) | 去除文字裡的 AI 腔 |
| [technical-writing](Skills/technical-writing/SKILL.md) | 撰寫或審查技術文件的標準 |
| [reflect](Skills/reflect/SKILL.md) | 把這次對話的教訓寫進既有 skill |
| [correct](Skills/correct/SKILL.md) | 找出代理反覆犯的錯，讓它無法再發生 |
| [no-prose](Skills/no-prose/SKILL.md) | 把給代理看的規則改成程式、lint 或測試，並精簡其餘文字 |

<details>
<summary>24 個 <code>principle-*</code> 原則（由 <code>/poteto-mode</code> 視需要讀取，通常不必自己呼叫）</summary>

- [principle-attack-the-premise](Skills/principle-attack-the-premise/SKILL.md)
- [principle-boundary-discipline](Skills/principle-boundary-discipline/SKILL.md)
- [principle-build-the-lever](Skills/principle-build-the-lever/SKILL.md)
- [principle-encode-lessons-in-structure](Skills/principle-encode-lessons-in-structure/SKILL.md)
- [principle-exhaust-the-design-space](Skills/principle-exhaust-the-design-space/SKILL.md)
- [principle-experience-first](Skills/principle-experience-first/SKILL.md)
- [principle-explain-the-number](Skills/principle-explain-the-number/SKILL.md)
- [principle-fix-root-causes](Skills/principle-fix-root-causes/SKILL.md)
- [principle-foundational-thinking](Skills/principle-foundational-thinking/SKILL.md)
- [principle-guard-the-context-window](Skills/principle-guard-the-context-window/SKILL.md)
- [principle-laziness-protocol](Skills/principle-laziness-protocol/SKILL.md)
- [principle-make-operations-idempotent](Skills/principle-make-operations-idempotent/SKILL.md)
- [principle-migrate-callers-then-delete-legacy-apis](Skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md)
- [principle-minimize-reader-load](Skills/principle-minimize-reader-load/SKILL.md)
- [principle-model-the-domain](Skills/principle-model-the-domain/SKILL.md)
- [principle-never-block-on-the-human](Skills/principle-never-block-on-the-human/SKILL.md)
- [principle-outcome-oriented-execution](Skills/principle-outcome-oriented-execution/SKILL.md)
- [principle-prove-it-works](Skills/principle-prove-it-works/SKILL.md)
- [principle-redesign-from-first-principles](Skills/principle-redesign-from-first-principles/SKILL.md)
- [principle-separate-before-serializing-shared-state](Skills/principle-separate-before-serializing-shared-state/SKILL.md)
- [principle-sequence-verifiable-units](Skills/principle-sequence-verifiable-units/SKILL.md)
- [principle-subtract-before-you-add](Skills/principle-subtract-before-you-add/SKILL.md)
- [principle-test-behavior-not-implementation](Skills/principle-test-behavior-not-implementation/SKILL.md)
- [principle-type-system-discipline](Skills/principle-type-system-discipline/SKILL.md)

</details>

### 點名使用：其他

| Skill | 用途 |
| --- | --- |
| [ed-brainstorm](Skills/ed-brainstorm/SKILL.md) | 把模糊構想收斂成決策摘要，再交給 `/poteto-mode` |
| [security-pass](Skills/security-pass/SKILL.md) | 檢查權限、輸入與秘密等安全風險 |
| [find-skills](Skills/find-skills/SKILL.md) | 搜尋、評估並安裝外部 skills |
| [manage-ai-agent-config](Skills/manage-ai-agent-config/SKILL.md) | 維護本庫的 Skills 與 MCP 定義 |
| [rtk](Skills/rtk/SKILL.md) | 設定、檢查或移除 RTK 輸出壓縮 |

已移除的 32 個 skills 與替代方式，見[匯入稽核](Documentation~/Skill-Audit-2026-12-29-pstack.md)。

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

## Install

Run this command from any terminal with Node.js 18 or newer and Git:

```sh
npx --yes --allow-git=root github:InternetED/ai-agent-config
```

npm 12 refuses packages from Git unless you pass `--allow-git=root`, which allows only
the package named in the command. Older npm versions accept the option too.

Like the `skills` installer, this asks where the files should live instead of
silently choosing for you:

| Scope | Skills | Codex MCP | Claude Code MCP |
| --- | --- | --- | --- |
| User | `~/.agents/skills`, `~/.claude/skills` | `~/.codex/config.toml` | `~/.claude.json` |
| Project | `.agents/skills`, `.claude/skills` | `.codex/config.toml` | `.mcp.json` |

User scope follows `CLAUDE_CONFIG_DIR` and `CODEX_HOME` when they are set. The installer
also keeps its state and your backups in `.ai-agent-config/` in the same root; in a project,
that folder ignores itself in Git. Nothing else on disk changes.

For scripts or CI, choose the scope explicitly:

```sh
npx --yes --allow-git=root github:InternetED/ai-agent-config --scope user
npx --yes --allow-git=root github:InternetED/ai-agent-config --scope project
```

Project scope defaults to the current directory. Use `--project PATH` to target
another project. Restart an agent session that was already open if it does not
detect new Skills immediately.

The installer copies managed Skills and merges managed MCP entries without
replacing unrelated settings. It rejects unmanaged MCP name collisions and
validates configuration and Skill destinations before writing. If you already have
Skills with the same names, it lists them all and stops; `--force` moves yours to
`.ai-agent-config/backups/` and installs this package's versions. Edits made inside
an installed Skill are overwritten by the next installation. It creates
backups before changing MCP configuration and stores environment-variable names,
never credentials.

## Uninstall

```sh
npx --yes --allow-git=root github:InternetED/ai-agent-config --uninstall --scope user
npx --yes --allow-git=root github:InternetED/ai-agent-config --uninstall --scope project
```

This removes the Skills and MCP entries that the package installed and leaves everything
else, including an MCP entry you edited and the backups in `.ai-agent-config/backups/`. Add
`--dry-run` to preview. RTK and the `.codegraph/` folders in your projects are separate:
see [Optional RTK integration](#optional-rtk-integration), and delete `.codegraph/` yourself.

## Compatibility

From 1.0.0 on, these change only in a new major version:

- the names of the bundled Skills, and which of them start only when you name them;
- the installer's options and where it writes;
- that an installation keeps your own Skills and settings;
- that no Skill pushes, opens a PR, or merges unless you ask.

The wording and steps inside a Skill, the pinned CodeGraph version, and the files under
`Scripts/` can change in any release. An upstream Skill that is renamed or retired counts
as a name change here too.

## Source of truth

- `Skills/` contains portable Agent Skills. Each direct child is one Skill.
- `Config/mcp.servers.json` contains vendor-neutral MCP definitions.
- `Scripts/sync.mjs` validates, generates, and installs both client formats.

The package includes 75 Skills: the pstack engineering workflow, project decision, review,
browser, and writing Skills, Unity game development (`unity-dev`), per-project
CodeGraph indexing (`codegraph`), and optional RTK integration guidance.
It does not use a Codex plugin manifest or plugin installation lifecycle.

All 75 Skills have provenance in `upstreams.lock.json`: source repository, exact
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
npx --yes --allow-git=root github:InternetED/ai-agent-config --scope user
```

- **每台電腦一次**：上述安裝，之後重啟 Claude Code／Codex。
- **每個專案（含每個 worktree）一次**：建立 `.codegraph/` 索引。Skill 會要求代理在
  缺少索引時自動執行；這是代理指引，不是強制 hook。也可以自己在專案根目錄執行：

  ```sh
  CODEGRAPH_TELEMETRY=0 npx -y @colbymchenry/codegraph@1.6.7 init --yes --local-only
  ```

- 索引只留在本機、不進 Git；MCP server 執行期間會自動同步。
- MCP server 已關閉遙測；`init` 等 CLI 指令則靠環境變數 `CODEGRAPH_TELEMETRY=0` 關閉
  （PowerShell 先執行 `$env:CODEGRAPH_TELEMETRY = '0'`）。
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
npx --yes --allow-git=root github:InternetED/ai-agent-config --scope project --rtk both --dry-run
# Enable for this project
npx --yes --allow-git=root github:InternetED/ai-agent-config --scope project --rtk both
# Automatic Claude Code Bash integration across projects
npx --yes --allow-git=root github:InternetED/ai-agent-config --scope user --rtk claude
```

Use `--rtk codex` for Codex alone. The installer checks the binary and required
init options before package writes, then delegates to native RTK initialization.
It does not download/upgrade RTK or trust custom filters. Restart selected agents.

With verified RTK 0.49.0, project Claude setup adds prompt instructions without a
global hook; Codex uses `AGENTS.md` plus `RTK.md` without a hook. User Claude setup
registers a native Bash rewrite hook and preserves unrelated settings/hooks.
RTK 1.x adds hooks at project scope too (`.claude/settings.local.json`,
`.codex/hooks.json`) and an entry in your global Git ignore file; preview with `--dry-run`.
Hook behavior can change with upstream versions. Built-in Read/Grep/Glob tools
are not routed through a Bash hook. User Claude config respects RTK's
`CLAUDE_CONFIG_DIR` override; other locations are determined by native RTK.

RTK initialization is separate from Skills/MCP installation: a later RTK failure
returns nonzero but does not roll back an already successful package install.
Without `--rtk`, RTK is neither checked nor initialized. Omitting the flag on a
later install does **not** disable an existing integration. To remove a user-scope
integration, use `rtk init --global --uninstall` (Claude) or
`rtk init --global --codex --uninstall`. In a project, RTK 1.x accepts
`rtk init --uninstall` and `rtk init --codex --uninstall`; 0.49.0 cannot do that, so remove its block from the project's `CLAUDE.md` or `AGENTS.md` by hand.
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
npm run skillspector -- scan Skills/security-pass --no-llm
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
npx --yes --allow-git=root github:InternetED/ai-agent-config#v0.17.0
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

Local Skills, such as `ce-commit`, `ed-brainstorm`, `manage-ai-agent-config`, `security-pass`,
`spec-review`, and `unity-dev`, are protected from upstream overwrites. Durable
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

Unity never selects or installs a scope automatically. On import, Unity logs that the
Skill and document files have no `.meta` file and are ignored. That is expected: only
`Editor/` is a Unity asset, and the menu reads the rest from disk. See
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
