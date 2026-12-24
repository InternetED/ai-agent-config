# 隱藏狀態機的 TLA+ 模型

這些模型描述程式中沒有明寫、但實際存在的狀態機。它們是抽象模型，不會隨程式自動更新；修改對應程式時請一併檢查。

| 模型 | 對應程式 | 狀態藏在哪裡 |
| --- | --- | --- |
| `Installer.tla` | `Scripts/sync.mjs` 的 `install()` | owner marker、`state.json`、`.claude.json` 三者的組合 |
| `Promote.tla` | `Scripts/sync-upstreams.mjs` 的 `promoteStagedFiles()` 與呼叫端 `finally` | live、`.backup`、staging 目錄是否存在 |
| `Release.tla` | `validate.yml` 的 `concurrency` 與 `release.cjs` | GitHub Actions 的 running / pending 佇列 |

## 執行

需要 Java 與 [tla2tools.jar](https://github.com/tlaplus/tlaplus/releases)，在本目錄執行：

```sh
java -cp /path/to/tla2tools.jar tlc2.TLC -config Installer_fixed.cfg Installer.tla
```

`*_fixed` 對應現行程式（`Fixed = TRUE`、`QueueAll = TRUE`），必須通過；修改程式後要驗證的就是這三個。
`Installer_happy_path` 與 `Promote_one_failure` 是 0.13.0 仍正確的範圍，也會通過。
其餘設定檔保留 0.13.0 的缺陷，**預期會輸出反例**。對應的真實程式回歸測試在 `Scripts/test-recovery.mjs`。

## 抽象範圍

- `Installer` 只取一個 Skill、一個 MCP 名稱、一個目的根目錄；未涵蓋 Codex TOML、`--force` 與兩個安裝程序同時執行。
- `Installer` 的修正版假設重新讀取並取代 `.claude.json` 是原子操作；實際檔案仍有極短的競爭窗口。
- `Promote` 固定四個路徑，並限制失敗次數。
- `Release` 固定四次 push，每次都升版；未涵蓋 tag 與 draft。
