# 遊戲開發 Skill 用途與安裝清單

ENGINEERING REFERENCE

338 項獨立 Skills · 15 個來源專案

看用途 → 選 Skill → 交給 Agent 安裝

這份文件是選用清單。每項包含中文用途、清單名稱，以及指向原始 GitHub 目錄的安裝來源。可挑選單項安裝，無須先安裝整組。

## 可直接複製給 Codex 或其他 Agent

> 「請安裝這份清單中的［Skill 名稱或編號］。依該項的 GitHub 來源與目錄安裝到你的 Skill 位置，保留必要參考檔；若同名已存在，先說明差異，不要直接覆蓋。」

## 如何讀每一項

- 名稱：沿用分享清單的辨識名稱；若與上游不同，會另列原名。
- 用途：說明可協助完成的具體工作。
- 安裝：每項提供 repository 與目錄；點擊可開啟精確版本的來源。

## 安裝前只需確認

- Agent 支援 SKILL.md，並有取得來源及安裝權限。
- 編輯器、MCP、模型、API 與帳號依該項工作另行配置。
- Claude 專用指令需由目標 Agent 對應可用工具；並非全部即裝即跑。
- 名稱含「風格」者多為美術指引；「維護」者可能服務上游工具自身。

## 資料範圍

依 2026-12-05 已保存的來源快照整理，包含舊名稱轉接項。連結固定於各來源 commit；安裝最新版可請 Agent 另行核對。內容是能力摘要，未代表每項工作流程均已實際執行驗證。

## 先找你的工作領域

QUICK INDEX

| 工作領域 | 項數 | 來源專案 | 原 PDF 起始頁 |
| --- | ---: | --- | ---: |
| [01 企劃、開發流程與品質管理](#section-01) | 78 | Donchitos/Claude-Code-Game-Studios | 3 |
| [02 跨引擎程式、玩法與發行](#section-02) | 80 | gamedev-skills/awesome-gamedev-agent-skills | 13 |
| [03 引擎工具鏈與素材生成](#section-03) | 2 | htdt/godogen | 23 |
| [04 遊戲工作台與關卡構想](#section-04) | 2 | WhiteTowerAI/ohmygame | 24 |
| [05 Three.js 遊戲製作](#section-05) | 10 | majidmanzarpour/threejs-game-skills | 25 |
| [06 DSH 遊戲工作台](#section-06) | 1 | ZSeven-W/dsh-game-studio | 27 |
| [07 Unity 編輯器與 Blender 串接](#section-07) | 3 | CoplayDev/unity-mcp | 28 |
| [08 Godot AI 工具維護](#section-08) | 1 | hi-godot/godot-ai | 29 |
| [09 Unreal 編輯器與 Agent 工具](#section-09) | 3 | EpicGames/unreal-engine-skills-for-claude-code-plugin | 30 |
| [10 Phaser 4 開發專項](#section-10) | 33 | phaserjs/phaser | 31 |
| [11 Blender 建模、風格與資產流程](#section-11) | 94 | arjun988/blender-skills | 36 |
| [12 像素特效與動畫](#section-12) | 1 | patch-gg/pixelfx | 48 |
| [13 音樂、歌詞與音樂影片](#section-13) | 6 | ACE-Music/ACE-Step-1.5 | 49 |
| [14 瀏覽器測試與框架維護](#section-14) | 11 | microsoft/playwright | 50 |
| [15 遊戲 Mod、素材與實機驗證](#section-15) | 13 | rehan-remade/universal-modder | 52 |

找名稱：在 PDF 閱讀器使用 Ctrl+F 搜尋英文 Skill 名稱或中文用途。

交給 Agent：可直接提供本 PDF 與項目編號；同資料另附 Markdown，便於複製來源連結。

<a id="section-01"></a>

## 01 企劃、開發流程與品質管理

78 項 · `Donchitos/Claude-Code-Game-Studios`

工作室流程指引；部分步驟需專案範本、腳本與角色協作支援。

### 001 studio-adopt / 接手既有專案

稽核既有文件、流程與實作是否真正可用，找出與工作室流程的落差並排定遷移順序。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/adopt`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/adopt)
- 上游原名：`adopt`

### 002 studio-architecture-decision / 技術決策紀錄

整理技術問題、候選方案、選擇理由與後續影響，形成可追溯的 ADR。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/architecture-decision`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/architecture-decision)
- 上游原名：`architecture-decision`

### 003 studio-architecture-review / 架構一致性審查

比對遊戲設計需求與技術決策，找出未覆蓋需求、互相衝突的決策與引擎相容性問題。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/architecture-review`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/architecture-review)
- 上游原名：`architecture-review`

### 004 studio-art-bible / 遊戲美術規範

建立色彩、造型、材質與視覺識別規則，作為後續素材生產的共同標準。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/art-bible`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/art-bible)
- 上游原名：`art-bible`

### 005 studio-asset-audit / 素材品質稽核

檢查素材命名、檔案大小、格式、引用關係與孤立檔案，找出資產管理問題。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/asset-audit`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/asset-audit)
- 上游原名：`asset-audit`

### 006 studio-asset-spec / 單項素材規格

依遊戲設計與角色資料撰寫個別素材的外觀要求，並整理 AI 生成提示詞。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/asset-spec`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/asset-spec)
- 上游原名：`asset-spec`

### 007 studio-balance-check / 數值平衡檢查

分析公式與設定資料，找出失衡成長曲線、過強策略及經濟系統異常。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/balance-check`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/balance-check)
- 上游原名：`balance-check`

### 008 studio-brainstorm / 遊戲概念發想

引導探索不同遊戲點子、核心玩法與題材，再比較並收斂方向。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/brainstorm`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/brainstorm)
- 上游原名：`brainstorm`

### 009 studio-bug-report / 錯誤報告整理

把問題敘述或程式疑點整理成可重現的錯誤報告，包含嚴重度與重現步驟。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/bug-report`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/bug-report)
- 上游原名：`bug-report`

### 010 studio-bug-triage / 錯誤分級與排程

重新評估未解決問題的優先順序，安排迭代處理並找出反覆出現的系統性問題。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/bug-triage`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/bug-triage)
- 上游原名：`bug-triage`

### 011 studio-changelog / 變更紀錄舊入口

這是 studio-write-changelog 的舊名稱，會轉入正式的變更紀錄流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/changelog`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/changelog)
- 上游原名：`changelog`

### 012 studio-code-review / 程式碼審查

從架構、程式規範、可測試性、SOLID 與效能角度檢查已寫好的程式。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/code-review`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/code-review)
- 上游原名：`code-review`

### 013 studio-consistency-check / 設計文件一致性

以實體登錄表與跨文件比對，找出同一角色、物品或規則的不同版本。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/consistency-check`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/consistency-check)
- 上游原名：`consistency-check`

### 014 studio-content-audit / 內容實作盤點

比對設計文件規劃的內容數量與實際已完成項目，揭露缺漏或超出範圍的內容。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/content-audit`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/content-audit)
- 上游原名：`content-audit`

### 015 studio-create-architecture / 技術架構藍圖

在實作前規劃系統邊界與技術架構，對照指定引擎並標出未確認事項。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/create-architecture`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/create-architecture)
- 上游原名：`create-architecture`

### 016 studio-create-control-manifest / 工程規則摘要

從已接受的 ADR 萃取各系統必須遵守與禁止的做法，方便程式實作時查閱。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/create-control-manifest`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/create-control-manifest)
- 上游原名：`create-control-manifest`

### 017 studio-create-epics / 大型工作項目拆解

把遊戲設計與架構拆成對應模組的 Epic，建立較高層級的開發工作範圍。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/create-epics`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/create-epics)
- 上游原名：`create-epics`

### 018 studio-create-stories / 可實作故事拆解

把單一 Epic 拆成工程師能實作的工作故事，並補上驗收條件。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/create-stories`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/create-stories)
- 上游原名：`create-stories`

### 019 studio-cut / 完工範圍裁切

根據企劃與現有成果提出可刪減功能及打磨清單，協助收斂到可完成版本。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/cut`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/cut)
- 上游原名：`cut`

### 020 studio-day-one-patch / 首日更新修補

為正式版本後發現的已知問題安排小型修復迭代，包含 QA 關卡與回滾準備。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/day-one-patch`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/day-one-patch)
- 上游原名：`day-one-patch`

### 021 studio-design-review / 單份設計審查

審查一份設計文件是否完整、內部一致、可實作，適合交給工程師前使用。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/design-review`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/design-review)
- 上游原名：`design-review`

### 022 studio-design-system / 系統設計撰寫

逐段完成單一遊戲系統的設計文件，並串連相依系統與必要規則。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/design-system`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/design-system)
- 上游原名：`design-system`

### 023 studio-dev-story / 工作故事實作

依工作故事與 ADR 寫程式及測試，將已定義的功能落實到專案。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/dev-story`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/dev-story)
- 上游原名：`dev-story`

### 024 studio-estimate / 開發工作估算

根據複雜度、相依性、團隊速度與風險估算工作量，標示不確定程度。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/estimate`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/estimate)
- 上游原名：`estimate`

### 025 studio-gate-check / 開發階段關卡

檢查必要成果與阻礙，判斷專案是否具備進入下一開發階段的條件。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/gate-check`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/gate-check)
- 上游原名：`gate-check`

### 026 studio-help / 下一步舊入口

這是 studio-next-step 的舊名稱，導向目前專案下一步的建議流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/help`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/help)
- 上游原名：`help`

### 027 studio-hotfix / 緊急修復流程

組織緊急問題修復、分支與回補驗證，保留修復決策及操作紀錄。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/hotfix`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/hotfix)
- 上游原名：`hotfix`

### 028 studio-launch-checklist / 正式上市準備

跨程式、內容、商店、行銷、社群與基礎設施盤點上市前準備事項。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/launch-checklist`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/launch-checklist)
- 上游原名：`launch-checklist`

### 029 studio-localize / 在地化流程

找出寫死字串、建立翻譯表，規劃語音、文化檢查、RTL 與字串凍結流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/localize`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/localize)
- 上游原名：`localize`

### 030 studio-map-systems / 遊戲系統拆解

將概念拆成獨立系統、標示依賴並決定設計順序，建立系統總覽。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/map-systems`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/map-systems)
- 上游原名：`map-systems`

### 031 studio-milestone-review / 里程碑檢視

評估階段完成度、品質指標與風險，提出是否繼續推進的建議。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/milestone-review`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/milestone-review)
- 上游原名：`milestone-review`

### 032 studio-next-step / 專案下一步

根據目前狀態選出最合適的一項後續工作，協助卡住時恢復推進。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/next-step`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/next-step)
- 上游原名：`next-step`

### 033 studio-onboard / 新成員上手文件

依加入者角色整理專案現況、慣例與優先工作，縮短接手所需時間。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/onboard`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/onboard)
- 上游原名：`onboard`

### 034 studio-patch-notes / 玩家版本公告

把 Git 歷史與變更紀錄轉成玩家看得懂的更新內容與修正說明。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/patch-notes`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/patch-notes)
- 上游原名：`patch-notes`

### 035 studio-perf-profile / 效能分析規劃

找出效能瓶頸、比對預算，依影響排序優化建議。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/perf-profile`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/perf-profile)
- 上游原名：`perf-profile`

### 036 studio-playtest-report / 試玩回饋整理

提供試玩報告格式，或將零散觀察轉成結構化問題與回饋。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/playtest-report`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/playtest-report)
- 上游原名：`playtest-report`

### 037 studio-project-settings / 專案設定管理

查詢或調整工作室專案設定，並說明設定值來自哪一層來源。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/project-settings`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/project-settings)
- 上游原名：`project-settings`

### 038 studio-project-stage-detect / 開發階段辨識

檢查現有成果，辨識目前開發階段、缺漏與適合的後續工作。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/project-stage-detect`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/project-stage-detect)
- 上游原名：`project-stage-detect`

### 039 studio-propagate-design-change / 設計變更影響

找出因設計規則或數值變動而失效的 ADR，逐項整理需要更新的決策。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/propagate-design-change`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/propagate-design-change)
- 上游原名：`propagate-design-change`

### 040 studio-prototype / 可玩概念原型

從少量問題與單頁企劃開始製作原型，進行試玩與截圖，再評估繼續、轉向或停止。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/prototype`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/prototype)
- 上游原名：`prototype`

### 041 studio-qa-plan / 迭代 QA 計畫

依功能類型規劃自動化、整合、視覺與人工測試，界定冒煙測試範圍。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/qa-plan`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/qa-plan)
- 上游原名：`qa-plan`

### 042 studio-quick-design / 小變更規格

為數值微調與小型玩法變更寫輕量規格，可直接納入工作故事。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/quick-design`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/quick-design)
- 上游原名：`quick-design`

### 043 studio-regression-suite / 回歸測試覆蓋

比對設計關鍵流程與測試覆蓋，找出已修 Bug 尚未加入回歸測試的部分。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/regression-suite`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/regression-suite)
- 上游原名：`regression-suite`

### 044 studio-release-checklist / 發版檢查

檢查建置、平台要求、商店資料與發行前條件，整理尚未完成的項目。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/release-checklist`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/release-checklist)
- 上游原名：`release-checklist`

### 045 studio-retrospective / 迭代回顧

從完成工作、進度速度與阻礙整理可執行的改善措施。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/retrospective`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/retrospective)
- 上游原名：`retrospective`

### 046 studio-reverse-document / 從程式補文件

由既有程式或原型重建缺少的設計說明、架構紀錄或遊戲摘要。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/reverse-document`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/reverse-document)
- 上游原名：`reverse-document`

### 047 studio-review-all-gdds / 全局設計審查

跨系統檢視設計矛盾、主導策略、經濟失衡、認知負擔與核心方向偏離。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/review-all-gdds`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/review-all-gdds)
- 上游原名：`review-all-gdds`

### 048 studio-scope-check / 範圍膨脹檢查

比較目前與原始開發範圍，標出新增內容並量化工作量膨脹。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/scope-check`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/scope-check)
- 上游原名：`scope-check`

### 049 studio-security-audit / 遊戲安全審查

檢查存檔竄改、網路輸入、作弊面與資料曝光等問題，適用於公開或多人版本前。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/security-audit`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/security-audit)
- 上游原名：`security-audit`

### 050 studio-settings / 設定舊入口

這是 studio-project-settings 的舊名稱，轉入設定查詢與修改流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/settings`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/settings)
- 上游原名：`settings`

### 051 studio-setup-engine / 引擎環境準備

選定並固定引擎版本、建立所需工具鏈，或規劃既有版本升級。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/setup-engine`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/setup-engine)
- 上游原名：`setup-engine`

### 052 studio-skill-improve / Skill 品質改進

透過檢查、定向修正與重測改善 Skill，依結果決定保留或回退變更。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/skill-improve`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/skill-improve)
- 上游原名：`skill-improve`

### 053 studio-skill-test / Skill 檢查

以靜態檢查、規格、分類標準或稽核模式評估 Skill 結構與行為。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/skill-test`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/skill-test)
- 上游原名：`skill-test`

### 054 studio-smoke-check / 冒煙測試關卡

執行關鍵路徑自動化測試，判斷版本能否交給 QA 繼續驗證。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/smoke-check`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/smoke-check)
- 上游原名：`smoke-check`

### 055 studio-soak-test / 長時間穩定測試

規劃長時間遊玩時的觀察與紀錄，找出緩慢洩漏、疲乏與晚出現問題。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/soak-test`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/soak-test)
- 上游原名：`soak-test`

### 056 studio-sprint-plan / Sprint 工作規劃

依里程碑、既有完成項目與可用人力，建立或更新迭代計畫。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/sprint-plan`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/sprint-plan)
- 上游原名：`sprint-plan`

### 057 studio-sprint-status / Sprint 狀態摘要

快速整理燃盡進度、當前風險與重要阻礙，供團隊掌握狀況。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/sprint-status`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/sprint-status)
- 上游原名：`sprint-status`

### 058 studio-start / 首次使用引導

協助新使用者了解專案、選擇合適流程，或接入既有遊戲。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/start`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/start)
- 上游原名：`start`

### 059 studio-story-done / 故事完成驗收

逐項確認驗收條件與設計偏離，更新已完成工作故事的狀態。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/story-done`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/story-done)
- 上游原名：`story-done`

### 060 studio-story-readiness / 故事開工檢查

檢查驗收條件、未決問題、技術決策與依賴，判斷工作是否可開始。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/story-readiness`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/story-readiness)
- 上游原名：`story-readiness`

### 061 studio-team-audio / 音訊團隊流程

串接音訊方向、音效設計、技術美術與遊戲程式的工作，推進到整合。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-audio`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-audio)
- 上游原名：`team-audio`

### 062 studio-team-combat / 戰鬥團隊流程

整合戰鬥設計、程式、AI、特效、音效與 QA，完成一個戰鬥功能的開發流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-combat`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-combat)
- 上游原名：`team-combat`

### 063 studio-team-level / 關卡團隊流程

協調關卡、敘事、世界觀、美術與系統設計，形成完整區域的製作流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-level`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-level)
- 上游原名：`team-level`

### 064 studio-team-live-ops / 長期營運流程

整合活動設計、經濟、分析、社群與文案，規劃遊戲季節內容或限時活動。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-live-ops`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-live-ops)
- 上游原名：`team-live-ops`

### 065 studio-team-narrative / 敘事團隊流程

協調故事、世界觀與關卡敘事，讓劇情內容和遊戲場景一致。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-narrative`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-narrative)
- 上游原名：`team-narrative`

### 066 studio-team-polish / 功能打磨流程

結合效能、技術美術、音效與 QA，改善特定功能或區域的完成度。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-polish`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-polish)
- 上游原名：`team-polish`

### 067 studio-team-qa / 完整 QA 流程

從測試策略、案例設計到執行與放行整理完整測試週期。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-qa`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-qa)
- 上游原名：`team-qa`

### 068 studio-team-release / 版本發行流程

協調候選版本、測試、部署與製作管理，追蹤版本從候選到發布。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-release`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-release)
- 上游原名：`team-release`

### 069 studio-team-ui / 介面團隊流程

串接 UX 規格、視覺、程式實作、審查及打磨，完成 UI 製作流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/team-ui`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/team-ui)
- 上游原名：`team-ui`

### 070 studio-tech-debt / 技術債管理

掃描並分類程式庫中的技術債，維護可追蹤的優先修復清單。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/tech-debt`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/tech-debt)
- 上游原名：`tech-debt`

### 071 studio-test-evidence-review / 測試證據審查

檢查測試是否真的驗證功能與斷言，而非只有測試檔存在。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/test-evidence-review`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/test-evidence-review)
- 上游原名：`test-evidence-review`

### 072 studio-test-flakiness / 不穩定測試分析

從多次 CI 結果辨識偶發失敗，整理通過率與隔離建議。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/test-flakiness`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/test-flakiness)
- 上游原名：`test-flakiness`

### 073 studio-test-helpers / 測試輔助程式

依引擎建立斷言、資料工廠與 Mock 等共用測試工具。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/test-helpers`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/test-helpers)
- 上游原名：`test-helpers`

### 074 studio-test-setup / 測試與 CI 建置

建立測試目錄、引擎執行器與 GitHub Actions 等自動驗證流程。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/test-setup`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/test-setup)
- 上游原名：`test-setup`

### 075 studio-ux-design / UX 規格撰寫

依玩家旅程逐段定義畫面、流程或 HUD，並考量無障礙需求。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/ux-design`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/ux-design)
- 上游原名：`ux-design`

### 076 studio-ux-review / UX 設計審查

檢查 UX 文件、HUD 或元件規範與設計需求、無障礙原則是否一致。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/ux-review`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/ux-review)
- 上游原名：`ux-review`

### 077 studio-vertical-slice / 垂直切片驗證

製作涵蓋完整遊戲循環的端到端樣本，驗證正式量產前的技術與流程可行性。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/vertical-slice`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/vertical-slice)
- 上游原名：`vertical-slice`

### 078 studio-write-changelog / 變更紀錄撰寫

從 Git 提交與 Sprint 資料整理內部或玩家導向的變更紀錄。

- 安裝：[Donchitos/Claude-Code-Game-Studios → `.claude/skills/write-changelog`](https://github.com/Donchitos/Claude-Code-Game-Studios/tree/abc0de79d6ceb0b5d7aa693945849b3937afbe6a/.claude/skills/write-changelog)
- 上游原名：`write-changelog`

<a id="section-02"></a>

## 02 跨引擎程式、玩法與發行

80 項 · `gamedev-skills/awesome-gamedev-agent-skills`

依專案實際引擎和版本選用；發布類工作另需平台帳號及授權。

### 079 gamedev-router / 自動選擇遊戲 Skill

辨識專案引擎與工作類型，挑選適合的程式、美術、玩法或發行 Skill。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `router`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/router)
- 上游原名：`router`

### 080 ai-behavior-trees-utility-ai / 行為樹與效用 AI

製作 NPC 行為樹、黑板與評分式決策，改善追擊中斷、重複動作與決策來回切換。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/ai-behavior-trees-utility-ai`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/ai-behavior-trees-utility-ai)

### 081 audio-design / 遊戲音訊設計

規劃音量匯流排、混音、對話壓低配樂、動態音樂與音效變化。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/audio-design`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/audio-design)

### 082 camera-systems / 遊戲攝影機

製作 2D 跟隨、第三人稱環繞、第一人稱視角與分割畫面，調整邊界及穿牆問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/camera-systems`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/camera-systems)

### 083 create-game-assets / 遊戲美術資產

規劃與生成一致風格的 Sprite、像素圖、圖塊、圖示及材質，檢查透明度與來源紀錄。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/create-game-assets`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/create-game-assets)

### 084 dialogue-systems / 分支對話

以 Ink、Yarn Spinner 或 JSON 製作對話節點、選項、條件、變數與在地化 ID。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/dialogue-systems`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/dialogue-systems)

### 085 game-ai / 敵人與 NPC AI

選擇狀態機、行為樹或 GOAP 等架構，製作感知、巡邏、追擊與 A* 尋路。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/game-ai`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/game-ai)

### 086 game-feel / 遊戲操作回饋

加入畫面震動、命中停頓、補間、擠壓伸展與擊退，改善遊戲的重量感和爽快感。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/game-feel`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/game-feel)

### 087 game-ui-ux / 遊戲 UI 與 UX

規劃 HUD、選單、縮放、安全區、手把焦點與無障礙，處理手機與寬螢幕適配。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/game-ui-ux`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/game-ui-ux)

### 088 input-systems / 輸入架構

設計動作映射、搖桿死區、輸入緩衝與按鍵重綁，改善漏按與不同鍵盤配置問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/input-systems`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/input-systems)

### 089 level-design / 關卡設計

依角色能力規劃關卡尺寸、節奏、鑰匙與能力門檻，檢查無法前進的軟鎖問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/level-design`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/level-design)

### 090 performance-optimization / 遊戲效能優化

量測 CPU 或 GPU 瓶頸，再處理 Draw Call、物件池與 GC 等造成低幀率的原因。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/performance-optimization`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/performance-optimization)

### 091 physics-tuning / 物理手感調整

調整固定時間步、插值、連續碰撞、阻尼與求解設定，改善抖動、穿牆與漂浮感。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/physics-tuning`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/physics-tuning)

### 092 procedural-gen / 程序生成

製作可重現種子的地城、WFC 地圖、噪聲地形與掉落表。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/procedural-gen`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/procedural-gen)

### 093 save-systems / 存檔系統

設計存讀檔欄位、多槽位、自動存檔、原子寫入與版本遷移，降低資料損壞風險。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/save-systems`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/save-systems)

### 094 shader-programming / Shader 技術

實作溶解、外框、邊緣光與後製效果，說明 GLSL／HLSL 對應與效果數學。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/disciplines/shader-programming`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/disciplines/shader-programming)

### 095 ebitengine-game / Go 2D 遊戲

用 Ebitengine 製作與除錯 2D 遊戲，涵蓋輸入、像素縮放、音訊與多平台建置。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/ebitengine/ebitengine-game`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/ebitengine/ebitengine-game)

### 096 card-game / 卡牌與牌組構築

設計卡牌資料、效果解譯器、牌庫區域、觸發堆疊與可重現洗牌。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/card-game`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/card-game)

### 097 fps-shooter / 第一人稱射擊

設計射線或彈體武器、擊殺時間、距離衰減、後座力、瞄準靈敏度與命中補償。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/fps-shooter`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/fps-shooter)

### 098 platformer / 平台跳躍玩法

製作可變跳高、土狼時間、跳躍緩衝、牆跳、檢查點與單向平台等玩法。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/platformer`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/platformer)

### 099 puzzle / 格子與邏輯解謎

製作三消連鎖、推箱子、數獨或數織規則，加入可精確復原的撤銷與關卡求解驗證。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/puzzle`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/puzzle)

### 100 roguelike / Roguelike 循環

設計單局進程、永久死亡、局外成長、每日種子、回合順序與視野規則。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/roguelike`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/roguelike)

### 101 rpg / RPG 成長系統

設計屬性修飾、經驗曲線、傷害公式、裝備詞綴與任務，處理卸裝後數值錯誤。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/rpg`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/rpg)

### 102 survival-crafting / 生存與合成

設計採集、配方、科技樹、負重、腐敗、飢餓、溫度及基地建造循環。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/survival-crafting`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/survival-crafting)

### 103 tower-defense / 塔防玩法

設計路線、波次、目標優先順序、敵人抗性與金錢經濟，檢查塔與波次平衡。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/tower-defense`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/tower-defense)

### 104 visual-novel / 視覺小說

製作分支路線、結局、隨時存檔、歷史回顧、已讀跳過與打字機文字。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/genres/visual-novel`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/genres/visual-novel)

### 105 godot-2d-movement / Godot 2D 移動

用 CharacterBody2D 實作平台跳躍、俯視八方向移動、斜坡與單向平台。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-2d-movement`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-2d-movement)

### 106 godot-3d-essentials / Godot 3D 場景

建立 3D 攝影機、燈光、環境、材質與 GridMap，修正座標與場景顯示問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-3d-essentials`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-3d-essentials)

### 107 godot-animation / Godot 動畫

使用 AnimationPlayer、AnimationTree、AnimatedSprite2D 與 Tween 製作並除錯動畫。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-animation`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-animation)

### 108 godot-audio / Godot 音訊

串接 2D／3D 音效、配樂、音量與靜音控制，處理循環、播放中斷與匯流排問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-audio`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-audio)

### 109 godot-csharp / Godot C#

撰寫 Godot .NET 節點、Export 與 Signal，處理 C# 建置及與 GDScript 互通。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-csharp`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-csharp)

### 110 godot-export / Godot 匯出

設定桌面、Web 與 Android 匯出範本和命令列流程，排查 Web 空白或資源遺漏。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-export`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-export)

### 111 godot-gdscript-headless-testing / Godot 無視窗測試

建立 headless GDScript 測試與 CI，讓腳本失敗能正確回傳失敗狀態。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-gdscript-headless-testing`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-gdscript-headless-testing)

### 112 godot-gdscript / GDScript 程式

處理型別、export、onready、await 與舊版移植，修正 GDScript 語法和生命週期問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-gdscript`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-gdscript)

### 113 godot-multiplayer / Godot 多人連線

實作 ENet 開房與加入、RPC、多人生成及狀態同步，驗證多實例連線。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-multiplayer`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-multiplayer)

### 114 godot-nodes-scenes / Godot 節點與場景

建立可重用場景、動態生成與 Autoload，排查節點引用、資源路徑及 UID 問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-nodes-scenes`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-nodes-scenes)

### 115 godot-physics / Godot 物理

設定 2D／3D 物理物件、碰撞層、Area、RayCast 與空間查詢。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-physics`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-physics)

### 116 godot-resources / Godot 資料資產

以自訂 Resource 製作道具、敵人與數值設定，處理共享引用、複製與載入問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-resources`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-resources)

### 117 godot-shaders / Godot Shader

撰寫 2D、3D 與粒子 Shader，串接 ShaderMaterial 並排查編譯及顯示問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-shaders`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-shaders)

### 118 godot-signals-groups / Godot 事件與群組

使用型別化 Signal、Callable、事件匯流排與群組廣播，降低節點硬引用。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-signals-groups`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-signals-groups)

### 119 godot-tilemap / Godot 圖塊地圖

使用 TileMapLayer、TileSet、自動地形與執行期格子操作建立 2D 關卡。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-tilemap`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-tilemap)

### 120 godot-ui-control / Godot 選單與 HUD

利用 Control、Container、Theme 與焦點設定製作 UI，處理縮放、點擊與手把操作。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/godot/godot-ui-control`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/godot/godot-ui-control)

### 121 bevy-ecs / Bevy ECS

以 Rust 建立 Bevy 元件、系統、排程、狀態與測試，處理 Query 衝突和版本差異。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/bevy-ecs`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/bevy-ecs)

### 122 defold-core / Defold 開發

以 Lua 製作集合、遊戲物件、輸入、訊息、工廠與場景代理，處理建置和載入問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/defold-core`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/defold-core)

### 123 love2d-core / LÖVE 2D 開發

製作 Lua 遊戲迴圈、固定時間步、像素縮放與本機存檔，修正幀率相依行為。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/love2d-core`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/love2d-core)

### 124 pygame-core / Pygame 開發

以 pygame-ce 製作事件、更新與繪圖迴圈、Sprite 群組及無視窗測試。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/pygame-core`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/pygame-core)

### 125 roblox-characters / Roblox 角色

處理角色生成、重生、Humanoid、R6／R15 骨架、動畫與工具裝備。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-characters`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-characters)

### 126 roblox-datastores / Roblox 存檔

建立 DataStore 存讀檔、Session Lock 與排行榜，處理限流、重複物品及資料遺失。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-datastores`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-datastores)

### 127 roblox-luau / Roblox Luau

撰寫 Script、LocalScript、ModuleScript、服務與型別化 Luau，整理程式結構。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-luau`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-luau)

### 128 roblox-networking / Roblox 網路

設計 RemoteEvent／RemoteFunction、伺服器權威、限流與命中驗證，降低客戶端濫用。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-networking`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-networking)

### 129 roblox-physics / Roblox 物理

設定組件、約束、碰撞群組、Raycast、Shapecast 與網路所有權。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-physics`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-physics)

### 130 roblox-simulator-economy / Roblox 放置經濟

計算升級成本、每秒收益、重生節奏、大數值顯示與抽取機率。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-simulator-economy`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-simulator-economy)

### 131 roblox-studio-workflow / Roblox 專案操作

辨識 Studio 或 Rojo 專案的真正來源，執行修改並選擇正確測試方式驗證。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-studio-workflow`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-studio-workflow)

### 132 roblox-ui / Roblox UI

製作 HUD、商店與設定選單，處理安全區、手機適配、重生與手把焦點。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/other-engines/roblox-ui`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/other-engines/roblox-ui)

### 133 unity-animation / Unity 角色動畫

配置 Animator 狀態、Blend Tree、遮罩層、Root Motion 與人形 IK。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-animation`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-animation)

### 134 unity-build-pipeline / Unity 建置流程

設定 Build Profiles、腳本化建置、IL2CPP、裁切、Addressables 與 CI。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-build-pipeline`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-build-pipeline)

### 135 unity-build-size / Unity 包體縮減

讀取 Build Report，找出貼圖、模型、音訊等占用來源並調整各平台匯出設定。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-build-size`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-build-size)

### 136 unity-csharp-scripting / Unity C# 玩法

撰寫與修正 MonoBehaviour、序列化和遊戲腳本，維持 meta／GUID 並執行測試。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-csharp-scripting`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-csharp-scripting)

### 137 unity-input-system / Unity 新輸入系統

建立 Input Actions、Action Maps、PlayerInput 與控制方案，處理輸入失效或舊 API 遷移。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-input-system`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-input-system)

### 138 unity-navmesh / Unity 導航尋路

烘焙 NavMesh、設定 Agent 與 Link，製作巡邏追擊及執行期重建導航。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-navmesh`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-navmesh)

### 139 unity-physics / Unity 物理

使用 2D／3D Rigidbody、作用力、碰撞矩陣與射線，修正穿透與觸發問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-physics`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-physics)

### 140 unity-scriptableobjects / Unity 資料驅動

以 ScriptableObject 製作道具、卡牌、共用變數及事件通道，拆解硬耦合設定。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-scriptableobjects`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-scriptableobjects)

### 141 unity-tilemap-2d / Unity 2D 圖塊

設定 Tile Palette、Rule Tile、合併碰撞與執行期鋪圖，處理六角及等角地圖。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unity/unity-tilemap-2d`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unity/unity-tilemap-2d)

### 142 unreal-behavior-trees / Unreal NPC AI

使用行為樹、Blackboard、EQS 與 StateTree 製作敵人決策並排查 MoveTo 問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unreal/unreal-behavior-trees`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unreal/unreal-behavior-trees)

### 143 unreal-blueprints / Unreal 藍圖

製作 Blueprint 類別與事件流程，使用介面及事件分派器串接功能並排除編譯錯誤。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unreal/unreal-blueprints`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unreal/unreal-blueprints)

### 144 unreal-cpp-gameplay / Unreal C++ 玩法

撰寫反射類別、Gameplay Framework 與安全引用，處理模組設定、UHT 與連結問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unreal/unreal-cpp-gameplay`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unreal/unreal-cpp-gameplay)

### 145 unreal-enhanced-input / Unreal 輸入

設定 Enhanced Input 的動作、映射情境與重綁按鍵，處理重生後輸入失效。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unreal/unreal-enhanced-input`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unreal/unreal-enhanced-input)

### 146 unreal-niagara / Unreal Niagara

建立粒子系統、發射器與參數，從 C++ 或藍圖觸發武器、命中及環境特效。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unreal/unreal-niagara`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unreal/unreal-niagara)

### 147 unreal-packaging / Unreal 打包

執行 Shipping、Cook、Pak／IoStore 與 RunUAT，排查地圖遺漏及打包錯誤。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/unreal/unreal-packaging`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/unreal/unreal-packaging)

### 148 phaser-arcade-physics / Phaser 輕量物理

製作 Arcade Physics 移動、重力、碰撞、重疊偵測與子彈池。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/web-engines/phaser-arcade-physics`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/web-engines/phaser-arcade-physics)

### 149 phaser-core / Phaser 遊戲基礎

設定遊戲與場景生命週期、素材載入、場景切換，排除黑畫面及版本遷移問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/web-engines/phaser-core`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/web-engines/phaser-core)

### 150 pixijs-rendering / PixiJS 2D 顯示

建立 PixiJS v8 場景、素材、Sprite 與拖曳互動，處理空白畫布及版本移植。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/web-engines/pixijs-rendering`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/web-engines/pixijs-rendering)

### 151 threejs-gltf-loading / Three.js 模型載入

載入 GLB／glTF 與壓縮材質，播放、混合和複製骨架動畫。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/web-engines/threejs-gltf-loading`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/web-engines/threejs-gltf-loading)

### 152 threejs-materials-lighting / Three.js 材質燈光

配置 PBR 材質、燈光、陰影、HDR 環境及色調映射，排查偏黑或過曝。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/web-engines/threejs-materials-lighting`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/web-engines/threejs-materials-lighting)

### 153 threejs-scene-setup / Three.js 場景基礎

建立場景、攝影機、渲染器、動畫迴圈與視窗縮放，處理模組及畫布問題。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/web-engines/threejs-scene-setup`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/web-engines/threejs-scene-setup)

### 154 game-docs / 遊戲設計文件

撰寫單頁 GDD、功能索引與短規格，更新文件以符合程式和試玩結果。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/workflows/game-docs`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/workflows/game-docs)

### 155 game-jam / Game Jam 規劃

依活動規則與期限裁定遊戲範圍、排程、裁切功能並檢查繳交版本。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/workflows/game-jam`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/workflows/game-jam)

### 156 itch-publish / itch.io 發布

使用 butler 上傳或更新遊戲、平台 Channel 與 HTML5 版本；發布需帳號與授權。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/workflows/itch-publish`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/workflows/itch-publish)

### 157 prototype-fast / 快速玩法原型

圍繞一個待驗證問題製作灰盒原型、除錯 HUD 與試玩，再判斷保留或重調。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/workflows/prototype-fast`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/workflows/prototype-fast)

### 158 steam-publish / Steam 發布

準備 SteamPipe Depot、建置腳本、測試分支與商店流程；需 Steamworks 權限。

- 安裝：[gamedev-skills/awesome-gamedev-agent-skills → `skills/workflows/steam-publish`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/tree/523eb36dee00ab9c4c1d7a5eff1406e49ea5bc10/skills/workflows/steam-publish)

<a id="section-03"></a>

## 03 引擎工具鏈與素材生成

2 項 · `htdt/godogen`

依任務配置引擎、生成服務或本機模型；安裝 Skill 不等於安裝工具。

### 159 asset-gen / 跨媒體素材生成

串接生成服務或本機工具，製作圖片、透明 Sprite、3D、骨架動作、音效及語音。

- 安裝：[htdt/godogen → `skills/asset-gen`](https://github.com/htdt/godogen/tree/07eaa1d11e82dc15bfdee1fcda994ec09cb6d965/skills/asset-gen)

### 160 engine-guide / 引擎與工具鏈指南

協助選擇 Godot、Bevy 或網頁引擎，建立工具鏈、建置及無視窗截圖錄影流程。

- 安裝：[htdt/godogen → `skills/engine-guide`](https://github.com/htdt/godogen/tree/07eaa1d11e82dc15bfdee1fcda994ec09cb6d965/skills/engine-guide)

<a id="section-04"></a>

## 04 遊戲工作台與關卡構想

2 項 · `WhiteTowerAI/ohmygame`

工作台 Skill 需要 OhMyGame 專案與已配置的服務；關卡點子為設計指引。

### 161 ohmygame-studio / OhMyGame 工作台

在 OhMyGame 專案內使用已配置的生成工具、設計與素材畫布，並進行實際視窗試玩。

- 安裝：[WhiteTowerAI/ohmygame → `integrations/skills/ohmygame-studio`](https://github.com/WhiteTowerAI/ohmygame/tree/12f7e671c7db48ec2e55f2d1d1e81435d21e82ed/integrations/skills/ohmygame-studio)

### 162 level-ideas / 關卡點子

為正在製作的遊戲提出多個關卡布局與變化方向，供設計者挑選。

- 安裝：[WhiteTowerAI/ohmygame → `packages/plugin-examples/level-ideas/skills/level-ideas`](https://github.com/WhiteTowerAI/ohmygame/tree/12f7e671c7db48ec2e55f2d1d1e81435d21e82ed/packages/plugin-examples/level-ideas/skills/level-ideas)

<a id="section-05"></a>

## 05 Three.js 遊戲製作

10 項 · `majidmanzarpour/threejs-game-skills`

依任務需要 Three.js 環境、測試工具或 Tripo、ElevenLabs、Gemini 等服務。

### 163 threejs-3d-generator / Three.js 3D 生成

透過 Tripo API 生成、貼圖、綁骨架、動畫、減面與轉換 GLB／FBX 素材。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-3d-generator`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-3d-generator)

### 164 threejs-aaa-graphics-builder / Three.js 畫面升級

改善美術方向、程序模型、PBR、光影、Shader 與 LOD，並用視覺評分檢查成果。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-aaa-graphics-builder`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-aaa-graphics-builder)

### 165 threejs-aaa-vfx-builder / Three.js 即時特效

製作技能、槍火、斬擊、爆炸、護盾與傳送門，組合粒子、拖尾、閃電與時間節奏。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-aaa-vfx-builder`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-aaa-vfx-builder)

### 166 threejs-audio-generator / Three.js 音訊生成

透過 ElevenLabs 製作音效、環境音、配樂、語音與清理音訊，整合至 Web Audio。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-audio-generator`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-audio-generator)

### 167 threejs-debug-profiler / Three.js 除錯分析

排查黑畫面、渲染、素材、動畫、輸入與音訊問題，分析繪製及記憶體成本。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-debug-profiler`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-debug-profiler)

### 168 threejs-game-director / Three.js 開發入口

把整體 Three.js 遊戲需求分派到玩法、畫面、特效、UI、生成、除錯與發行 Skill。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-game-director`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-game-director)

### 169 threejs-game-ui-designer / Three.js 遊戲 UI

設計 HUD、選單、勝敗畫面、設定、觸控與響應式版面，使介面符合遊戲視覺。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-game-ui-designer`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-game-ui-designer)

### 170 threejs-gameplay-systems / Three.js 玩法系統

建立專案骨架、核心循環、實體、輸入、攝影機、碰撞、分數與操作回饋。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-gameplay-systems`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-gameplay-systems)

### 171 threejs-image-generator / Three.js 圖片生成

透過 Gemini 圖像 API 製作或修改概念圖、材質參考、背景、圖示與宣傳靜態圖。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-image-generator`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-image-generator)

### 172 threejs-qa-release / Three.js 測試發版

執行自動試玩、行動版檢查、正式建置、畫面基準與發布風險整理。

- 安裝：[majidmanzarpour/threejs-game-skills → `skills/threejs-qa-release`](https://github.com/majidmanzarpour/threejs-game-skills/tree/8cbda8bbfeb9b47b4c683bc32edb9bf04e3e16e2/skills/threejs-qa-release)

<a id="section-06"></a>

## 06 DSH 遊戲工作台

1 項 · `ZSeven-W/dsh-game-studio`

需要 DSH 工具及相關執行環境；平台匯出和上傳另有設定需求。

### 173 dsh-game-studio / DSH 遊戲工作台

使用 DSH 工具製作 Canvas／Three.js 遊戲、生成素材與試玩，並準備網頁或微信小遊戲匯出。

- 安裝：[ZSeven-W/dsh-game-studio → `skills/game-studio`](https://github.com/ZSeven-W/dsh-game-studio/tree/0b830dd81cfede23b9299e732d1f7e525ab8f94e/skills/game-studio)
- 上游原名：`game-studio`

<a id="section-07"></a>

## 07 Unity 編輯器與 Blender 串接

3 項 · `CoplayDev/unity-mcp`

編輯器操作需可用 MCP；Blender 匯入流程需兩端連線。

### 174 blender-to-unity / Blender 匯入 Unity

透過已連接的兩端 MCP 匯出 Blender 模型、匯入 Unity 並放置於場景。

- 安裝：[CoplayDev/unity-mcp → `.claude/skills/blender-to-unity`](https://github.com/CoplayDev/unity-mcp/tree/19b66ecef4ac3a9be22a7a62ea21accb975c39e7/.claude/skills/blender-to-unity)

### 175 mcp-source / Unity MCP 來源切換

在已連接專案切換 MCP for Unity 的正式、測試、分支或本機套件來源。

- 安裝：[CoplayDev/unity-mcp → `.claude/skills/mcp-source`](https://github.com/CoplayDev/unity-mcp/tree/19b66ecef4ac3a9be22a7a62ea21accb975c39e7/.claude/skills/mcp-source)

### 176 unity-mcp-skill / Unity 編輯器操作

透過 MCP 查詢及修改物件、場景和腳本，執行測試與編輯器自動化。

- 安裝：[CoplayDev/unity-mcp → `unity-mcp-skill`](https://github.com/CoplayDev/unity-mcp/tree/19b66ecef4ac3a9be22a7a62ea21accb975c39e7/unity-mcp-skill)
- 上游原名：`unity-mcp-orchestrator`

<a id="section-08"></a>

## 08 Godot AI 工具維護

1 項 · `hi-godot/godot-ai`

此項驗證 Godot AI 工具專案的變更，不是一般遊戲測試總入口。

### 177 godot-ai-verification / Godot AI 專案驗證

為 Godot AI 工具本身的變更執行 Python、GDScript 與編輯器連線測試，屬工具維護用途。

- 安裝：[hi-godot/godot-ai → `.claude/skills/verification`](https://github.com/hi-godot/godot-ai/tree/9804f2fd79ac3a00d964269803ca793f2fbf90c3/.claude/skills/verification)
- 上游原名：`verification`

<a id="section-09"></a>

## 09 Unreal 編輯器與 Agent 工具

3 項 · `EpicGames/unreal-engine-skills-for-claude-code-plugin`

需 Unreal 專案及其 MCP 整合；主機須對應原本的 Claude 工具呼叫方式。

### 178 create-toolset / Unreal MCP 工具擴充

撰寫與註冊可由 Agent 呼叫的 Unreal Toolset，擴充現有編輯器工具方法。

- 安裝：[EpicGames/unreal-engine-skills-for-claude-code-plugin → `skills/create-toolset`](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin/tree/0e27bde2b55c5d3f6948532f4296aaa3654d8f4b/skills/create-toolset)

### 179 unreal-mcp / Unreal 編輯器操作

透過即時 MCP 連線查詢或修改 Actor、藍圖、材質、Widget、Niagara 等專案內容。

- 安裝：[EpicGames/unreal-engine-skills-for-claude-code-plugin → `skills/unreal-mcp`](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin/tree/0e27bde2b55c5d3f6948532f4296aaa3654d8f4b/skills/unreal-mcp)

### 180 unreal-skill / Unreal Agent Skill

建立、修改與審查註冊於 Unreal MCP 的編輯器 Agent Skill，屬工作流程擴充。

- 安裝：[EpicGames/unreal-engine-skills-for-claude-code-plugin → `skills/unreal-skill`](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin/tree/0e27bde2b55c5d3f6948532f4296aaa3654d8f4b/skills/unreal-skill)

<a id="section-10"></a>

## 10 Phaser 4 開發專項

33 項 · `phaserjs/phaser`

此組主要依 Phaser 4 API 編寫；先確認專案版本，再採用對應寫法。

### 181 phaser-actions-and-utilities / Phaser 批次物件工具

批次排列、環形放置、隨機分布與修改物件，使用陣列、物件及字串輔助函式。

- 安裝：[phaserjs/phaser → `skills/actions-and-utilities`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/actions-and-utilities)
- 上游原名：`actions-and-utilities`

### 182 phaser-animations / Phaser 影格動畫

從圖集或 Aseprite 建立走路、待機、爆炸動畫，控制切換、串接、速度與完成事件。

- 安裝：[phaserjs/phaser → `skills/animations`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/animations)
- 上游原名：`animations`

### 183 phaser-audio-and-sound / Phaser 音訊

播放音效與循環配樂、設定音量與空間音訊，處理瀏覽器自動播放解鎖。

- 安裝：[phaserjs/phaser → `skills/audio-and-sound`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/audio-and-sound)
- 上游原名：`audio-and-sound`

### 184 phaser-cameras / Phaser 攝影機

製作跟隨、縮放、邊界、淡入淡出、震動，以及小地圖與獨立 HUD 攝影機。

- 安裝：[phaserjs/phaser → `skills/cameras`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/cameras)
- 上游原名：`cameras`

### 185 phaser-curves-and-paths / Phaser 曲線路徑

建立貝茲、樣條與路徑跟隨，讓敵人或車輛沿路線移動或等距排列物件。

- 安裝：[phaserjs/phaser → `skills/curves-and-paths`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/curves-and-paths)
- 上游原名：`curves-and-paths`

### 186 phaser-custom-rendering / Phaser 自訂渲染

撰寫 GLSL、Shader 物件、自訂 Filter 與 Render Node，製作背景、CRT 或扭曲效果。

- 安裝：[phaserjs/phaser → `skills/custom-rendering`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/custom-rendering)
- 上游原名：`custom-rendering`

### 187 phaser-data-manager / Phaser 遊戲資料

以物件、場景或全域 DataManager 儲存分數、血量與狀態，使用事件更新 HUD。

- 安裝：[phaserjs/phaser → `skills/data-manager`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/data-manager)
- 上游原名：`data-manager`

### 188 phaser-events-system / Phaser 事件系統

建立事件與跨場景訊息，清理重啟後殘留監聽，避免重複觸發和記憶體洩漏。

- 安裝：[phaserjs/phaser → `skills/events-system`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/events-system)
- 上游原名：`events-system`

### 189 phaser-filters-and-postfx / Phaser 後製效果

加入發光、模糊、陰影、Bloom、像素化、灰階與畫面轉場等 Filter。

- 安裝：[phaserjs/phaser → `skills/filters-and-postfx`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/filters-and-postfx)
- 上游原名：`filters-and-postfx`

### 190 phaser-game-object-components / Phaser 物件外觀

設定染色、透明度、混合、深度、原點、縮放與裁切，處理共用元件 API。

- 安裝：[phaserjs/phaser → `skills/game-object-components`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/game-object-components)
- 上游原名：`game-object-components`

### 191 phaser-game-setup-and-config / Phaser 專案設定

建立遊戲、選擇 WebGL／Canvas、設定尺寸、幀率與外掛，處理啟動及熱重載。

- 安裝：[phaserjs/phaser → `skills/game-setup-and-config`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/game-setup-and-config)
- 上游原名：`game-setup-and-config`

### 192 phaser-geometry-and-math / Phaser 幾何數學

計算向量、角度、距離、形狀重疊、插值、種子亂數與色彩轉換。

- 安裝：[phaserjs/phaser → `skills/geometry-and-math`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/geometry-and-math)
- 上游原名：`geometry-and-math`

### 193 phaser-graphics-and-shapes / Phaser 向量圖形

以 Graphics 和 Shape 繪製血條、面板、圓角按鈕、漸層與程序圖形。

- 安裝：[phaserjs/phaser → `skills/graphics-and-shapes`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/graphics-and-shapes)
- 上游原名：`graphics-and-shapes`

### 194 phaser-groups-and-containers / Phaser 物件組織

使用 Group 建立物件池，以 Container 組合 UI，透過 Layer 管理繪製順序。

- 安裝：[phaserjs/phaser → `skills/groups-and-containers`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/groups-and-containers)
- 上游原名：`groups-and-containers`

### 195 phaser-input-keyboard-mouse-touch / Phaser 輸入互動

製作鍵盤、滑鼠、觸控、手把、拖放與指標鎖定，處理互動範圍及鍵盤擷取。

- 安裝：[phaserjs/phaser → `skills/input-keyboard-mouse-touch`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/input-keyboard-mouse-touch)
- 上游原名：`input-keyboard-mouse-touch`

### 196 phaser-lighting / Phaser 動態光照

製作手電筒、火把、聚光燈與日夜氣氛，使用法線貼圖、環境光及自陰影。

- 安裝：[phaserjs/phaser → `skills/lighting`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/lighting)
- 上游原名：`lighting`

### 197 phaser-loading-assets / Phaser 素材載入

載入圖片、圖集、音訊、影片、字型和地圖，製作進度條與按需載入流程。

- 安裝：[phaserjs/phaser → `skills/loading-assets`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/loading-assets)
- 上游原名：`loading-assets`

### 198 phaser-masks-and-stencils / Phaser 遮罩裁切

製作圓形小地圖、戰爭迷霧、暗幕開孔及捲動 UI 裁切，處理 Mask 和 Stencil。

- 安裝：[phaserjs/phaser → `skills/masks-and-stencils`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/masks-and-stencils)
- 上游原名：`masks-and-stencils`

### 199 phaser-particles / Phaser 粒子特效

製作火焰、煙霧、爆炸、雨、紙花與拖尾，設定發射區域、重力及跟隨目標。

- 安裝：[phaserjs/phaser → `skills/particles`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/particles)
- 上游原名：`particles`

### 200 phaser-phaser4-core / Phaser 4 使用入口

整理 Phaser 4 的核心規則並指引相關專項，避免沿用已移除的 Phaser 3 API。

- 安裝：[phaserjs/phaser → `skills/phaser4-core`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/phaser4-core)
- 上游原名：`phaser4-core`

### 201 phaser-physics-arcade / Phaser Arcade Physics

製作平台、子彈、拾取物與俯視移動，設定重力、碰撞群組、世界邊界及圖塊碰撞。

- 安裝：[phaserjs/phaser → `skills/physics-arcade`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/physics-arcade)
- 上游原名：`physics-arcade`

### 202 phaser-physics-matter / Phaser Matter Physics

製作旋轉剛體、堆疊、布娃娃、鏈條、關節和物理解謎，設定感應器及複合碰撞。

- 安裝：[phaserjs/phaser → `skills/physics-matter`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/physics-matter)
- 上游原名：`physics-matter`

### 203 phaser-render-textures / Phaser 離屏貼圖

繪製到 RenderTexture 或 DynamicTexture，製作塗鴉、殘影、貼花、小地圖與合成貼圖。

- 安裝：[phaserjs/phaser → `skills/render-textures`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/render-textures)
- 上游原名：`render-textures`

### 204 phaser-scale-and-responsive / Phaser 響應式畫面

設定 FIT／RESIZE、全螢幕、方向提示、高 DPI 與整數像素縮放。

- 安裝：[phaserjs/phaser → `skills/scale-and-responsive`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/scale-and-responsive)
- 上游原名：`scale-and-responsive`

### 205 phaser-scenes / Phaser 場景管理

建立選單、關卡、HUD 與暫停場景，處理切換、並行場景、傳值與生命週期清理。

- 安裝：[phaserjs/phaser → `skills/scenes`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/scenes)
- 上游原名：`scenes`

### 206 phaser-sprites-and-images / Phaser 圖片物件

建立 Image、Sprite、NineSlice 與 TileSprite，用於角色、物件、視差背景及 UI 面板。

- 安裝：[phaserjs/phaser → `skills/sprites-and-images`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/sprites-and-images)
- 上游原名：`sprites-and-images`

### 207 phaser-text-and-bitmaptext / Phaser 文字顯示

製作一般文字與 BitmapText，處理字型、折行、描邊、陰影、RTL 與動態文字效果。

- 安裝：[phaserjs/phaser → `skills/text-and-bitmaptext`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/text-and-bitmaptext)
- 上游原名：`text-and-bitmaptext`

### 208 phaser-tilemaps / Phaser 圖塊地圖

載入 Tiled／CSV 地圖，建立圖層、碰撞及物件，支援等角、六角與動態修改。

- 安裝：[phaserjs/phaser → `skills/tilemaps`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/tilemaps)
- 上游原名：`tilemaps`

### 209 phaser-time-and-timers / Phaser 計時流程

製作倒數、冷卻、定時生怪、延遲與時間線，控制時間倍率和暫停。

- 安裝：[phaserjs/phaser → `skills/time-and-timers`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/time-and-timers)
- 上游原名：`time-and-timers`

### 210 phaser-tweens / Phaser 補間動畫

製作移動、淡入、縮放、彈跳、計分跳數與串接動畫，使用 easing、repeat 和 yoyo。

- 安裝：[phaserjs/phaser → `skills/tweens`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/tweens)
- 上游原名：`tweens`

### 211 phaser-v3-to-v4-migration / Phaser 3 升級

將 Phaser 3 的渲染、特效、遮罩與其他 API 遷移到 Phaser 4，處理移除與改名項目。

- 安裝：[phaserjs/phaser → `skills/v3-to-v4-migration`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/v3-to-v4-migration)
- 上游原名：`v3-to-v4-migration`

### 212 phaser-v4-new-features / Phaser 4 新功能索引

查找 Phaser 4.0 至 4.3 新增能力及其對應 Skill，協助選擇適用 API。

- 安裝：[phaserjs/phaser → `skills/v4-new-features`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/v4-new-features)
- 上游原名：`v4-new-features`

### 213 phaser-world3d / Phaser 輕量 3D

使用 World3D 在 2D 專案中建立復古 3D 物件、地形、光影、天空及貼花。

- 安裝：[phaserjs/phaser → `skills/world3d`](https://github.com/phaserjs/phaser/tree/b7a2fd61891e8ee284ef0dea3692a18b68ebe7e7/skills/world3d)
- 上游原名：`world3d`

<a id="section-11"></a>

## 11 Blender 建模、風格與資產流程

94 項 · `arjun988/blender-skills`

操作類需 Blender 與可用控制方式；風格和類型項目主要提供美術方向。

### 214 blender-analog-found-footage-horror / 類比錄影恐怖風格

規劃 VHS、CRT 與拾獲影像美術，透過鏡頭缺陷和紀錄片構圖營造恐怖氣氛。

- 安裝：[arjun988/blender-skills → `.claude/skills/analog-found-footage-horror`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/analog-found-footage-horror)
- 上游原名：`analog-found-footage-horror`

### 215 blender-animation / Blender 遊戲動畫

製作走跑待機、戰鬥、機械及攝影機動畫，使用曲線編輯器、約束與 NLA。

- 安裝：[arjun988/blender-skills → `.claude/skills/animation`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/animation)
- 上游原名：`animation`

### 216 blender-anime-style / 日系動畫風格

規劃卡通渲染、明確色塊、乾淨輪廓與動漫比例，套用到 Blender 素材。

- 安裝：[arjun988/blender-skills → `.claude/skills/anime-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/anime-style)
- 上游原名：`anime-style`

### 217 blender-apocalypse-worlds / 末日世界美術

規劃廢土、殭屍、入侵與反烏托邦場景的造型和環境語言。

- 安裝：[arjun988/blender-skills → `.claude/skills/apocalypse-worlds`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/apocalypse-worlds)
- 上游原名：`apocalypse-worlds`

### 218 blender-archviz / 建築視覺化

以真實尺度、材質、光影與攝影機製作室內外建築靜態圖或動畫。

- 安裝：[arjun988/blender-skills → `.claude/skills/archviz`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/archviz)
- 上游原名：`archviz`

### 219 blender-asset-optimization / Blender 資產優化

檢查多邊形、拓撲、UV、材質數量、命名及集合，改善進入遊戲前的資產效能。

- 安裝：[arjun988/blender-skills → `.claude/skills/asset-optimization`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/asset-optimization)
- 上游原名：`asset-optimization`

### 220 blender-biome-worlds / 生態區域美術

規劃水下、沙漠、極地、叢林、地下或浮島的場景視覺與素材方向。

- 安裝：[arjun988/blender-skills → `.claude/skills/biome-worlds`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/biome-worlds)
- 上游原名：`biome-worlds`

### 221 blender-director / Blender 製作入口

依參考圖與資產需求安排建模、材質、動畫及匯出等專項的製作順序。

- 安裝：[arjun988/blender-skills → `.claude/skills/blender-director`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/blender-director)

### 222 blender-modeler / Blender 基礎建模

操作 Edit Mode、修改器、集合與精確建模，製作灰盒、整理網格及場景。

- 安裝：[arjun988/blender-skills → `.claude/skills/blender-modeler`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/blender-modeler)

### 223 blender-body-horror-style / 肉體恐怖風格

設計突變、融合與異常生物形態，以材質和造型表現肉體恐怖。

- 安裝：[arjun988/blender-skills → `.claude/skills/body-horror-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/body-horror-style)
- 上游原名：`body-horror-style`

### 224 blender-brutalist-mood / 粗獷主義建築

使用裸露混凝土、巨大尺度與嚴峻構圖，建立建築或場景的壓迫氣氛。

- 安裝：[arjun988/blender-skills → `.claude/skills/brutalist-mood`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/brutalist-mood)
- 上游原名：`brutalist-mood`

### 225 blender-camera-cinematography / Blender 鏡頭語言

設計焦段、取景、構圖、攝影機動作與分鏡，改善動畫或場景展示。

- 安裝：[arjun988/blender-skills → `.claude/skills/camera-cinematography`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/camera-cinematography)
- 上游原名：`camera-cinematography`

### 226 blender-cartoon-style / 卡通造型風格

以誇張、可擠壓伸展的形體、鮮明色彩與清楚輪廓製作卡通資產。

- 安裝：[arjun988/blender-skills → `.claude/skills/cartoon-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/cartoon-style)
- 上游原名：`cartoon-style`

### 227 blender-character-archetypes / 角色原型設計

規劃奇幻種族、怪物、職業與身型，建立角色外觀語言和辨識特徵。

- 安裝：[arjun988/blender-skills → `.claude/skills/character-archetypes`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/character-archetypes)
- 上游原名：`character-archetypes`

### 228 blender-character-artist / Blender 角色建模

製作人體、臉部、服裝與頭髮，整理適合動畫變形的角色網格。

- 安裝：[arjun988/blender-skills → `.claude/skills/character-artist`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/character-artist)
- 上游原名：`character-artist`

### 229 blender-chibi-style / Q 版角色風格

以大頭、簡化解剖與可愛輪廓規劃 Chibi／SD 角色比例。

- 安裝：[arjun988/blender-skills → `.claude/skills/chibi-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/chibi-style)
- 上游原名：`chibi-style`

### 230 blender-cloth-sim / Blender 布料模擬

建立服裝灰盒、布料模擬和固定群組，再烘焙成 Shape Key 或快取。

- 安裝：[arjun988/blender-skills → `.claude/skills/cloth-sim`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/cloth-sim)
- 上游原名：`cloth-sim`

### 231 blender-collision-proxy / 遊戲碰撞代理

製作凸包、膠囊或簡化碰撞網格，整理引擎匯入所需的命名。

- 安裝：[arjun988/blender-skills → `.claude/skills/collision-proxy`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/collision-proxy)
- 上游原名：`collision-proxy`

### 232 blender-comic-book-style / 漫畫視覺風格

運用墨線、網點、高反差與漫畫分鏡構圖，設計 Blender 資產外觀。

- 安裝：[arjun988/blender-skills → `.claude/skills/comic-book-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/comic-book-style)
- 上游原名：`comic-book-style`

### 233 blender-compositing / Blender 合成

組合 Render Pass、調色、眩光與其他合成節點，製作最終輸出畫面。

- 安裝：[arjun988/blender-skills → `.claude/skills/compositing`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/compositing)
- 上游原名：`compositing`

### 234 blender-cosmic-eldritch-horror / 宇宙恐怖美術

用不可能尺度、異常空間與難以理解的形體規劃場景和生物外觀。

- 安裝：[arjun988/blender-skills → `.claude/skills/cosmic-eldritch-horror`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/cosmic-eldritch-horror)
- 上游原名：`cosmic-eldritch-horror`

### 235 blender-cozy-wholesome-mood / 療癒溫馨美術

為素材與場景設定可愛、放鬆、和平的色彩、形體與光線方向。

- 安裝：[arjun988/blender-skills → `.claude/skills/cozy-wholesome-mood`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/cozy-wholesome-mood)
- 上游原名：`cozy-wholesome-mood`

### 236 blender-creature-artist / Blender 生物建模

製作奇幻生物、外星人與怪物，考量肌肉、骨架和動畫所需的形體。

- 安裝：[arjun988/blender-skills → `.claude/skills/creature-artist`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/creature-artist)
- 上游原名：`creature-artist`

### 237 blender-dark-gritty-mood / 陰暗頹敗氣氛

使用鏽蝕、荒廢、衰敗與工業元素，營造孤寂、粗糙或憂鬱場景。

- 安裝：[arjun988/blender-skills → `.claude/skills/dark-gritty-mood`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/dark-gritty-mood)
- 上游原名：`dark-gritty-mood`

### 238 blender-dream-surreal-mood / 夢境超現實氣氛

以不尋常形體、色彩與場景組合表現夢境、神秘或混沌感。

- 安裝：[arjun988/blender-skills → `.claude/skills/dream-surreal-mood`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/dream-surreal-mood)
- 上游原名：`dream-surreal-mood`

### 239 blender-dream-weirdcore-style / Dreamcore／Weirdcore

規劃帶懷舊錯位、閾限感與超現實童年空間的視覺方向。

- 安裝：[arjun988/blender-skills → `.claude/skills/dream-weirdcore-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/dream-weirdcore-style)
- 上游原名：`dream-weirdcore-style`

### 240 blender-environment-artist / Blender 環境製作

製作模組建築、地形、植被與場景構圖，支援遊戲環境及空間敘事。

- 安裝：[arjun988/blender-skills → `.claude/skills/environment-artist`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/environment-artist)
- 上游原名：`environment-artist`

### 241 blender-export-pipeline / Blender 通用匯出

匯出 FBX、glTF、OBJ、USD 或 Alembic，檢查尺度、軸心、法線、材質與動畫。

- 安裝：[arjun988/blender-skills → `.claude/skills/export-pipeline`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/export-pipeline)
- 上游原名：`export-pipeline`

### 242 blender-fantasy-worlds / 奇幻世界美術

規劃中古、高奇幻、黑暗奇幻或都市奇幻的建築、道具與世界素材。

- 安裝：[arjun988/blender-skills → `.claude/skills/fantasy-worlds`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/fantasy-worlds)
- 上游原名：`fantasy-worlds`

### 243 blender-folk-horror-style / 民俗恐怖美術

以鄉村、儀式、白日不安與異常社群元素構成恐怖場景。

- 安裝：[arjun988/blender-skills → `.claude/skills/folk-horror-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/folk-horror-style)
- 上游原名：`folk-horror-style`

### 244 blender-frutiger-aero-style / Frutiger Aero 風格

運用光亮擬物、水感、自然與科技樂觀感，建立 2000 年代未來風格。

- 安裝：[arjun988/blender-skills → `.claude/skills/frutiger-aero-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/frutiger-aero-style)
- 上游原名：`frutiger-aero-style`

### 245 blender-genre-action-combat / 動作戰鬥美術

為動作、清版與格鬥遊戲規劃清楚可讀的戰鬥空間和道具；不負責戰鬥程式。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-action-combat`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-action-combat)
- 上游原名：`genre-action-combat`

### 246 blender-genre-card-party-idle / 卡牌派對放置美術

規劃卡牌、派對、放置、教育或節奏遊戲的 3D 展示空間與素材風格。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-card-party-idle`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-card-party-idle)
- 上游原名：`genre-card-party-idle`

### 247 blender-genre-metroidvania-roguelike / 探索與隨機地城美術

為類銀河戰士及 Roguelike 規劃區域門檻、房間模組和易辨識道具。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-metroidvania-roguelike`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-metroidvania-roguelike)
- 上游原名：`genre-metroidvania-roguelike`

### 248 blender-genre-narrative-vn / 敘事與 VN 美術

為視覺小說、互動電影或步行模擬規劃敘事背景與場景呈現。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-narrative-vn`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-narrative-vn)
- 上游原名：`genre-narrative-vn`

### 249 blender-genre-open-world-sandbox / 開放世界美術

規劃可穿越尺度、地標、生態區域與探索道具，服務開放世界場景設計。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-open-world-sandbox`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-open-world-sandbox)
- 上游原名：`genre-open-world-sandbox`

### 250 blender-genre-puzzle-platformer / 解謎與跳躍美術

規劃清楚的可互動物件、跳躍空間與危險標示，改善關卡視覺可讀性。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-puzzle-platformer`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-puzzle-platformer)
- 上游原名：`genre-puzzle-platformer`

### 251 blender-genre-racing-sports / 競速與運動美術

製作賽道地標、場館模組與高速移動時仍可辨認的環境元素。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-racing-sports`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-racing-sports)
- 上游原名：`genre-racing-sports`

### 252 blender-genre-rpg / RPG 世界美術

規劃角色扮演世界的區域識別、裝備與戰利品稀有度視覺。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-rpg`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-rpg)
- 上游原名：`genre-rpg`

### 253 blender-genre-shooter / 射擊遊戲美術

依射線、掩體與戰場辨識需求規劃 FPS、TPS 或撤離射擊地圖及道具。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-shooter`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-shooter)
- 上游原名：`genre-shooter`

### 254 blender-genre-soulslike / Soulslike 美術

以紀念碑尺度、陰鬱空間、霧門與篝火地標建立類魂視覺語言。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-soulslike`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-soulslike)
- 上游原名：`genre-soulslike`

### 255 blender-genre-stealth / 潛行遊戲美術

規劃陰影區、巡邏友善布局、遮蔽材質與躲藏空間。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-stealth`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-stealth)
- 上游原名：`genre-stealth`

### 256 blender-genre-strategy-sim / 策略與模擬美術

為 RTS、塔防、MOBA、城市建造或殖民模擬規劃清楚的建築、單位與場景外觀。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-strategy-sim`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-strategy-sim)
- 上游原名：`genre-strategy-sim`

### 257 blender-genre-survival / 生存遊戲美術

規劃資源、合成與求生場景的物件辨識及緊張路線；不負責完整生存程式。

- 安裝：[arjun988/blender-skills → `.claude/skills/genre-survival`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/genre-survival)
- 上游原名：`genre-survival`

### 258 blender-geometry-nodes / Blender 幾何節點

製作可重用 Geometry Nodes 群組，用於散佈、植物、建築、管線與程序資產。

- 安裝：[arjun988/blender-skills → `.claude/skills/geometry-nodes`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/geometry-nodes)
- 上游原名：`geometry-nodes`

### 259 blender-godot-export / Blender 匯出 Godot

以 glTF／GLB 匯出正確尺度、材質、動畫片段及碰撞形狀，準備 Godot 匯入。

- 安裝：[arjun988/blender-skills → `.claude/skills/godot-export`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/godot-export)
- 上游原名：`godot-export`

### 260 blender-hair-groom / Blender 毛髮

使用曲線、粒子或幾何節點製作毛髮，或建立遊戲用 Hair Card。

- 安裝：[arjun988/blender-skills → `.claude/skills/hair-groom`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/hair-groom)
- 上游原名：`hair-groom`

### 261 blender-hand-painted-style / 手繪貼圖風格

規劃筆觸色彩、柔和明暗與節制 PBR 的手繪材質外觀。

- 安裝：[arjun988/blender-skills → `.claude/skills/hand-painted-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/hand-painted-style)
- 上游原名：`hand-painted-style`

### 262 blender-hard-surface / Blender 硬表面

製作機械、武器、載具和科幻道具，使用布林、倒角與面板細節工作流程。

- 安裝：[arjun988/blender-skills → `.claude/skills/hard-surface`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/hard-surface)
- 上游原名：`hard-surface`

### 263 blender-hd-2d-style / HD-2D 風格

結合像素角色與 3D 場景，規劃景深與戲劇性光影的視覺方向。

- 安裝：[arjun988/blender-skills → `.claude/skills/hd-2d-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/hd-2d-style)
- 上游原名：`hd-2d-style`

### 264 blender-historical-worlds / 歷史題材美術

規劃西部、海盜、武士、古文明等時代建築、角色與道具的造型方向。

- 安裝：[arjun988/blender-skills → `.claude/skills/historical-worlds`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/historical-worlds)
- 上游原名：`historical-worlds`

### 265 blender-horror-style / 心理恐怖美術

利用稀疏工業空間、類比質感與壓迫光影，建立心理恐怖場景。

- 安裝：[arjun988/blender-skills → `.claude/skills/horror-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/horror-style)
- 上游原名：`horror-style`

### 266 blender-indie-horror-aesthetics / 獨立恐怖風格

為低成本恐怖、企業空間、木屋、森林或醫院題材挑選一致的視覺語言。

- 安裝：[arjun988/blender-skills → `.claude/skills/indie-horror-aesthetics`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/indie-horror-aesthetics)
- 上游原名：`indie-horror-aesthetics`

### 267 blender-isometric-style / 等角遊戲美術

設定等角攝影機、微縮景觀構圖、清楚輪廓與圖塊規則。

- 安裝：[arjun988/blender-skills → `.claude/skills/isometric-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/isometric-style)
- 上游原名：`isometric-style`

### 268 blender-lighting / Blender 打光

建立三點光、HDRI、體積光、輪廓光及氣氛照明，驗證資產與場景表現。

- 安裝：[arjun988/blender-skills → `.claude/skills/lighting`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/lighting)
- 上游原名：`lighting`

### 269 blender-liminal-space-style / 閾限空間風格

製作空曠過渡建築、異常熟悉感與重複空間，營造 Backrooms 類氣氛。

- 安裝：[arjun988/blender-skills → `.claude/skills/liminal-space-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/liminal-space-style)
- 上游原名：`liminal-space-style`

### 270 blender-lod-pipeline / Blender LOD

產生與命名不同細節層級，設定畫面占比目標並驗證切換品質。

- 安裝：[arjun988/blender-skills → `.claude/skills/lod-pipeline`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/lod-pipeline)
- 上游原名：`lod-pipeline`

### 271 blender-lookdev / Blender 外觀開發

反覆調整材質、光線與攝影機，透過截圖比較確認資產的明暗與材質表現。

- 安裝：[arjun988/blender-skills → `.claude/skills/lookdev`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/lookdev)
- 上游原名：`lookdev`

### 272 blender-lowpoly-style / 低多邊形風格

以少量面數、簡單材質與清楚輪廓製作低模遊戲視覺。

- 安裝：[arjun988/blender-skills → `.claude/skills/lowpoly-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/lowpoly-style)
- 上游原名：`lowpoly-style`

### 273 blender-manga-style / 日式漫畫風格

以單色明暗、速度線、網點與漫畫分格概念設計畫面。

- 安裝：[arjun988/blender-skills → `.claude/skills/manga-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/manga-style)
- 上游原名：`manga-style`

### 274 blender-mascot-puppet-horror / 吉祥物恐怖風格

將歡樂角色、布偶和泡棉材質轉成不協調的外觀及表演方向。

- 安裝：[arjun988/blender-skills → `.claude/skills/mascot-puppet-horror`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/mascot-puppet-horror)
- 上游原名：`mascot-puppet-horror`

### 275 blender-materials / Blender 材質

建立金屬、木材、混凝土、布料、玻璃、髒污和鏽蝕等 PBR 或風格化材質。

- 安裝：[arjun988/blender-skills → `.claude/skills/materials`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/materials)
- 上游原名：`materials`

### 276 blender-minimalist-style / 極簡美術

利用簡化形體、有限色盤與留白建立極簡或抽象視覺。

- 安裝：[arjun988/blender-skills → `.claude/skills/minimalist-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/minimalist-style)
- 上游原名：`minimalist-style`

### 277 blender-neon-retrofuturism / 霓虹復古未來

以網格地平線、鍍鉻與黃昏色盤製作蒸氣波、合成波或復古未來氣氛。

- 安裝：[arjun988/blender-skills → `.claude/skills/neon-retrofuturism`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/neon-retrofuturism)
- 上游原名：`neon-retrofuturism`

### 278 blender-noir-style / 黑色電影風格

規劃高反差光線、濕街道、剪影及單色調的 Noir 場景。

- 安裝：[arjun988/blender-skills → `.claude/skills/noir-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/noir-style)
- 上游原名：`noir-style`

### 279 blender-painterly-style / 繪畫式美術

透過柔和邊緣、顏料質感與插畫打光，營造水彩或油畫外觀。

- 安裝：[arjun988/blender-skills → `.claude/skills/painterly-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/painterly-style)
- 上游原名：`painterly-style`

### 280 blender-physics-sim / Blender 物理模擬

建立剛體、軟體、破碎、約束與快取烘焙，用於動態演示或素材製作。

- 安裝：[arjun988/blender-skills → `.claude/skills/physics-sim`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/physics-sim)
- 上游原名：`physics-sim`

### 281 blender-pixel-art-style / 像素化 3D 美術

設定低解析貼圖與 texel 限制，使 Blender 資產適合像素渲染或 HD-2D。

- 安裝：[arjun988/blender-skills → `.claude/skills/pixel-art-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/pixel-art-style)
- 上游原名：`pixel-art-style`

### 282 blender-procedural-modeling / Blender 程序建模

使用修改器及幾何節點生成岩石、建築、道路、地形、植物與管線。

- 安裝：[arjun988/blender-skills → `.claude/skills/procedural-modeling`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/procedural-modeling)
- 上游原名：`procedural-modeling`

### 283 blender-prop-artist / Blender 道具建模

製作家具、工具、日用品、主角道具與可重用零件，強調辨識度。

- 安裝：[arjun988/blender-skills → `.claude/skills/prop-artist`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/prop-artist)
- 上游原名：`prop-artist`

### 284 blender-psx-horror-style / PSX 恐怖風格

結合低模、仿舊貼圖、有限色深、霧與恐怖構圖，製作 PS1 時代視覺。

- 安裝：[arjun988/blender-skills → `.claude/skills/psx-horror-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/psx-horror-style)
- 上游原名：`psx-horror-style`

### 285 blender-qa-review / Blender 資產品檢

以視窗截圖、命名與資產檢查表判斷模型能否交付，列出修正項目。

- 安裝：[arjun988/blender-skills → `.claude/skills/qa-review`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/qa-review)
- 上游原名：`qa-review`

### 286 blender-realistic-style / 寫實資產風格

以真實尺度、PBR、高模與掃描整理流程製作或優化寫實資產。

- 安裝：[arjun988/blender-skills → `.claude/skills/realistic-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/realistic-style)
- 上游原名：`realistic-style`

### 287 blender-rendering / Blender 渲染

設定 Cycles／Eevee、取樣、降噪、Render Pass 與色彩管理，輸出最終影像。

- 安裝：[arjun988/blender-skills → `.claude/skills/rendering`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/rendering)
- 上游原名：`rendering`

### 288 blender-retopology / Blender 重拓撲

將雕刻或高模重整為適合動畫、UV 與遊戲使用的低模及邊線流向。

- 安裝：[arjun988/blender-skills → `.claude/skills/retopology`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/retopology)
- 上游原名：`retopology`

### 289 blender-retro-16bit-style / 16 位元復古風格

以較豐富色盤、抖色與 Sprite 可讀性，規劃 SNES／Genesis 時代美術。

- 安裝：[arjun988/blender-skills → `.claude/skills/retro-16bit-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/retro-16bit-style)
- 上游原名：`retro-16bit-style`

### 290 blender-retro-8bit-style / 8 位元復古風格

以有限色盤與低解析限制，規劃 NES 時代像素化美術表現。

- 安裝：[arjun988/blender-skills → `.claude/skills/retro-8bit-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/retro-8bit-style)
- 上游原名：`retro-8bit-style`

### 291 blender-rigging / Blender 綁骨架

建立 IK／FK、約束、權重、臉部與機械骨架及 Driver，準備動畫控制。

- 安裝：[arjun988/blender-skills → `.claude/skills/rigging`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/rigging)
- 上游原名：`rigging`

### 292 blender-scene-assembly / Blender 場景組裝

以集合、連結與覆寫組織大型場景，整理可重用和適合分區載入的素材。

- 安裝：[arjun988/blender-skills → `.claude/skills/scene-assembly`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/scene-assembly)
- 上游原名：`scene-assembly`

### 293 blender-sci-fi-punk-worlds / 科幻與龐克世界

規劃太空、賽博、蒸氣、柴油、太陽能或生物龐克世界的素材語言。

- 安裝：[arjun988/blender-skills → `.claude/skills/sci-fi-punk-worlds`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/sci-fi-punk-worlds)
- 上游原名：`sci-fi-punk-worlds`

### 294 blender-sculpting / Blender 雕刻

使用動態拓撲、多解析與筆刷製作有機或硬表面細節、皺褶及破損。

- 安裝：[arjun988/blender-skills → `.claude/skills/sculpting`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/sculpting)
- 上游原名：`sculpting`

### 295 blender-set-dressing / 場景陳設敘事

透過道具密度、群組擺放和閱讀動線，讓室內外場景傳達故事。

- 安裝：[arjun988/blender-skills → `.claude/skills/set-dressing`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/set-dressing)
- 上游原名：`set-dressing`

### 296 blender-stop-motion-craft-style / 停格手作風格

模擬黏土、紙藝與手工材料痕跡，製作停格動畫風格資產。

- 安裝：[arjun988/blender-skills → `.claude/skills/stop-motion-craft-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/stop-motion-craft-style)
- 上游原名：`stop-motion-craft-style`

### 297 blender-stylized-style / 風格化美術

規劃造型誇張、色彩和諧、NPR 與手繪工作流程，建立非寫實資產。

- 安裝：[arjun988/blender-skills → `.claude/skills/stylized-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/stylized-style)
- 上游原名：`stylized-style`

### 298 blender-texture-workflow / Blender 貼圖流程

製作圖集、烘焙 AO／法線／粗糙度等貼圖，安排貼花並控制貼圖記憶體。

- 安裝：[arjun988/blender-skills → `.claude/skills/texture-workflow`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/texture-workflow)
- 上游原名：`texture-workflow`

### 299 blender-unity-export / Blender 匯出 Unity

準備 Unity 所需尺度、座標軸、材質、骨架、LOD 與碰撞匯入資料。

- 安裝：[arjun988/blender-skills → `.claude/skills/unity-export`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/unity-export)
- 上游原名：`unity-export`

### 300 blender-unreal-export / Blender 匯出 Unreal

設定 FBX 尺度、LOD、UCX 碰撞、Socket、材質及骨架網格匯出。

- 安裝：[arjun988/blender-skills → `.claude/skills/unreal-export`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/unreal-export)
- 上游原名：`unreal-export`

### 301 blender-uv-workflow / Blender UV

規劃切縫、展 UV、打包、像素密度、UDIM 與 Lightmap UV。

- 安裝：[arjun988/blender-skills → `.claude/skills/uv-workflow`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/uv-workflow)
- 上游原名：`uv-workflow`

### 302 blender-vector-style / 向量圖形風格

以平塗、俐落輪廓與圖像化表現，讓 Blender 資產呈現類向量視覺。

- 安裝：[arjun988/blender-skills → `.claude/skills/vector-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/vector-style)
- 上游原名：`vector-style`

### 303 blender-vegetation-artist / Blender 植被

製作樹木、植物、草片與葉片圖集，安排樹冠 LOD 及遊戲效能。

- 安裝：[arjun988/blender-skills → `.claude/skills/vegetation-artist`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/vegetation-artist)
- 上游原名：`vegetation-artist`

### 304 blender-vehicle-artist / Blender 載具

製作汽車、飛機、船舶、機甲與交通工具，兼顧比例、面板結構及 LOD。

- 安裝：[arjun988/blender-skills → `.claude/skills/vehicle-artist`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/vehicle-artist)
- 上游原名：`vehicle-artist`

### 305 blender-vfx-fx / Blender 特效

製作煙、火、粒子、拖尾及幾何節點特效，用於影片或遊戲資產製作。

- 安裝：[arjun988/blender-skills → `.claude/skills/vfx-fx`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/vfx-fx)
- 上游原名：`vfx-fx`

### 306 blender-visual-console-eras / 主機年代風格

依 PS1 至 PS5、街機或 DOS 等視覺特徵，搭配 CRT、VHS 與顆粒呈現。

- 安裝：[arjun988/blender-skills → `.claude/skills/visual-console-eras`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/visual-console-eras)
- 上游原名：`visual-console-eras`

### 307 blender-voxel-style / 體素風格

以方塊網格、有限色盤與區塊化素材製作體素或 Minecraft 類美術。

- 安裝：[arjun988/blender-skills → `.claude/skills/voxel-style`](https://github.com/arjun988/blender-skills/tree/904f095d8f36a6e72adaebb08d07f884a074743d/.claude/skills/voxel-style)
- 上游原名：`voxel-style`

<a id="section-12"></a>

## 12 像素特效與動畫

1 項 · `patch-gg/pixelfx`

需 pixelfx 程式庫及其執行、匯出環境。

### 308 pixelfx / 像素特效動畫

以 pixelfx 程式庫製作火焰、爆炸、斬擊、魔法等像素動畫，調色並匯出影格或圖集。

- 安裝：[patch-gg/pixelfx → `skills/pixelfx`](https://github.com/patch-gg/pixelfx/tree/5294518ce7c72e48b6100a744596e0acf57f2826/skills/pixelfx)

<a id="section-13"></a>

## 13 音樂、歌詞與音樂影片

6 項 · `ACE-Music/ACE-Step-1.5`

依功能需要 ACE-Step、模型、Whisper、Remotion 或外部 API。

### 309 acestep-docs / ACE-Step 環境指南

協助安裝、模型下載、GPU、介面與 API 設定，排查顯存、CUDA 或模型載入問題。

- 安裝：[ACE-Music/ACE-Step-1.5 → `.claude/skills/acestep-docs`](https://github.com/ACE-Music/ACE-Step-1.5/tree/ca1e85fe9430179831e6bc6be790c332190a3866/.claude/skills/acestep-docs)

### 310 acestep-lyrics-transcription / 歌曲歌詞轉錄

透過 Whisper 或 ElevenLabs 將歌曲轉成帶時間戳的 LRC、SRT 或 JSON 歌詞。

- 安裝：[ACE-Music/ACE-Step-1.5 → `.claude/skills/acestep-lyrics-transcription`](https://github.com/ACE-Music/ACE-Step-1.5/tree/ca1e85fe9430179831e6bc6be790c332190a3866/.claude/skills/acestep-lyrics-transcription)

### 311 acestep-simplemv / 歌詞音樂影片

使用 Remotion 將音訊、歌詞與標題製成帶波形和同步字幕的 MP4。

- 安裝：[ACE-Music/ACE-Step-1.5 → `.claude/skills/acestep-simplemv`](https://github.com/ACE-Music/ACE-Step-1.5/tree/ca1e85fe9430179831e6bc6be790c332190a3866/.claude/skills/acestep-simplemv)

### 312 acestep-songwriting / 歌曲創作規劃

規劃曲風描述、歌詞、BPM、調性、長度與段落，供 ACE-Step 生成使用。

- 安裝：[ACE-Music/ACE-Step-1.5 → `.claude/skills/acestep-songwriting`](https://github.com/ACE-Music/ACE-Step-1.5/tree/ca1e85fe9430179831e6bc6be790c332190a3866/.claude/skills/acestep-songwriting)

### 313 acestep-thumbnail / 歌曲封面生成

透過 Gemini API 生成歌曲封面、縮圖或音樂影片背景。

- 安裝：[ACE-Music/ACE-Step-1.5 → `.claude/skills/acestep-thumbnail`](https://github.com/ACE-Music/ACE-Step-1.5/tree/ca1e85fe9430179831e6bc6be790c332190a3866/.claude/skills/acestep-thumbnail)

### 314 acestep / AI 音樂生成

透過 ACE-Step API 生成、續接、重混或局部重繪音樂；需要服務與模型環境。

- 安裝：[ACE-Music/ACE-Step-1.5 → `.claude/skills/acestep`](https://github.com/ACE-Music/ACE-Step-1.5/tree/ca1e85fe9430179831e6bc6be790c332190a3866/.claude/skills/acestep)

<a id="section-14"></a>

## 14 瀏覽器測試與框架維護

11 項 · `microsoft/playwright`

CLI、元件測試及 Trace 適合應用開發；其他多為 Playwright 本身的維護流程。

### 315 api-review / Playwright API 審查

整理 Playwright 本身的新增 API、破壞性變更與文件差異，適合框架維護者。

- 安裝：[microsoft/playwright → `.claude/skills/api-review`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/api-review)

### 316 playwright-audit-deps / Playwright 依賴更新

檢查其 npm 執行期依賴的安全公告，更新套件並整理鎖檔變動表。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-audit-deps`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-audit-deps)

### 317 playwright-bisect-chromium / Chromium 回歸定位

比較預先建置的 Chrome 版本，以二分方式縮小造成瀏覽器回歸的提交範圍。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-bisect-chromium`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-bisect-chromium)

### 318 playwright-cherry-pick / Playwright 修補回補

將指定提交或 PR 回補到發行分支，整理相應標題與版本修補流程。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-cherry-pick`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-cherry-pick)

### 319 playwright-dev / Playwright 工具開發

協助開發 Playwright 的 API、MCP 工具、CLI 指令與供應依賴。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-dev`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-dev)

### 320 playwright-devops / Playwright CI 維運

分析 CI 失敗、除錯工作流程並處理框架發行相關維運。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-devops`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-devops)

### 321 playwright-release-notes / Playwright 版本公告

撰寫框架版本說明與 Node.js、Python、Java、.NET 對應公告。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-release-notes`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-release-notes)

### 322 playwright-test-results / Playwright 測試統計

查詢彙整的 DuckDB CI 結果，分析偶發失敗、失敗率、慢測試與指定提交結果。

- 安裝：[microsoft/playwright → `.claude/skills/playwright-test-results`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/.claude/skills/playwright-test-results)

### 323 playwright-cli / 瀏覽器自動操作

使用 Playwright CLI 自動操作瀏覽器、驗證網頁並處理 Playwright 測試。

- 安裝：[microsoft/playwright → `packages/playwright-core/src/tools/skills/playwright-cli`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/packages/playwright-core/src/tools/skills/playwright-cli)

### 324 playwright-component-testing / 前端元件測試

建立 React／Vue 元件故事展示頁，使用 Playwright 獨立測試元件。

- 安裝：[microsoft/playwright → `packages/playwright-core/src/tools/skills/playwright-component-testing`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/packages/playwright-core/src/tools/skills/playwright-component-testing)

### 325 playwright-trace / Playwright Trace 分析

從命令列檢查 Trace 的操作、請求、Console、錯誤、快照與截圖。

- 安裝：[microsoft/playwright → `packages/playwright-core/src/tools/skills/playwright-trace`](https://github.com/microsoft/playwright/tree/2cfa0bc6777a4b385a39d02c398738c850f03602/packages/playwright-core/src/tools/skills/playwright-trace)

<a id="section-15"></a>

## 15 遊戲 Mod、素材與實機驗證

13 項 · `rehan-remade/universal-modder`

依遊戲與平台配置工具；修改、逆向和素材使用需符合使用者的授權範圍。

### 326 asset-pipeline / 遊戲素材轉換

將圖片或 3D 轉成引擎需要的去背圖、規格影格、圖集、隊伍色遮罩與多方向 Sprite。

- 安裝：[rehan-remade/universal-modder → `skills/asset-pipeline`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/asset-pipeline)

### 327 blitz3d-decomp / Blitz3D 程式解析

在獲授權範圍內還原可讀 Blitz 原始碼、理解執行行為並規劃移植到其他引擎。

- 安裝：[rehan-remade/universal-modder → `skills/blitz3d-decomp`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/blitz3d-decomp)

### 328 fal-assets / fal 素材生成

透過 fal 服務生成 Sprite、圖示、貼圖、3D、骨架、音訊與影片，需服務設定。

- 安裝：[rehan-remade/universal-modder → `skills/fal-assets`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/fal-assets)

### 329 game-automation / 真實遊戲自動試玩

啟動遊戲、擷取畫面、操作鍵鼠及讀取日誌，驗證 Mod 是否在實際遊戲運作。

- 安裝：[rehan-remade/universal-modder → `skills/game-automation`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/game-automation)

### 330 game-recon / 遊戲 Mod 可行性調查

辨識已安裝遊戲的引擎、版本、載入器、資料位置與可用改造方式。

- 安裝：[rehan-remade/universal-modder → `skills/game-recon`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/game-recon)

### 331 game-research-websearch / Mod 技術資料搜尋

搜尋遊戲與引擎技術、社群工具及失效論壇封存，整理可追溯的研究資料。

- 安裝：[rehan-remade/universal-modder → `skills/game-research-websearch`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/game-research-websearch)

### 332 mashup-mods / 跨遊戲混搭 Mod

規劃跨遊戲內容、玩法或狀態串接，以及大型轉換 Mod；依權限與素材條件執行。

- 安裝：[rehan-remade/universal-modder → `skills/mashup-mods`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/mashup-mods)

### 333 mod-any-game / Mod 製作入口

從想法、技術辨識、程式與素材到真實遊戲驗證，串接既有 PC 遊戲 Mod 工作。

- 安裝：[rehan-remade/universal-modder → `skills/mod-any-game`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/mod-any-game)

### 334 port-a-mod / 舊 Mod 移植

比對舊版行為與新版本 API，將 Mod 移到更新遊戲版本或其他載入器。

- 安裝：[rehan-remade/universal-modder → `skills/port-a-mod`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/port-a-mod)

### 335 publish-mod / Mod 打包發行

整理成品檢查、README、安裝步驟、署名、版本與上傳平台；發布需使用者授權。

- 安裝：[rehan-remade/universal-modder → `skills/publish-mod`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/publish-mod)

### 336 reverse-engineering / 遊戲逆向分析

在獲授權範圍內分析程式、資料格式、記憶體與渲染流程，找出 Mod 所需掛接位置。

- 安裝：[rehan-remade/universal-modder → `skills/reverse-engineering`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/reverse-engineering)

### 337 share-field-notes / Mod 知識紀錄

搜尋與整理特定遊戲的改造路線、版本、驗證與陷阱，分享前另確認授權。

- 安裝：[rehan-remade/universal-modder → `skills/share-field-notes`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/share-field-notes)

### 338 showcase-video / Mod 展示影片

錄製遊戲畫面與遊戲音訊，挑選片段並剪輯標題、轉場、署名及配樂。

- 安裝：[rehan-remade/universal-modder → `skills/showcase-video`](https://github.com/rehan-remade/universal-modder/tree/a34eae75732d7fd5e7810abde188063e72829525/skills/showcase-video)
