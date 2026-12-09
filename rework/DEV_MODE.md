# Dev Mode — 開發者模式實作規格 v0.1

狀態：P0 Dev Mode MVP 已實作並用於本機隔離測試；P1 項目未實作。本規格描述測試工具，不批准任何未另行核准的職業技能、天賦、神祇或平衡修改。

## 1. 目的與優先順序

使開發者不用重打一場才能測試某個技能。先完成 MVP，再逐招實作新技能；原版遊戲及正常存檔不受影響。統一職業進程（50+50+20 點、二轉5格、進階二轉6格）仍是目標，不要求 Dev Mode 同時實作尚未存在的轉職功能。

## 2. 實作前調查（使用目前 repo，而非舊 bundle）

- 記錄 git status / HEAD、實際本機啟動指令、未修改時能否載入與開局；保存正常存檔備份。確認修改及使用授權。
- 搜尋現有開發入口、技能 registry、技能建立／學習／升級／移除 API、職業與天賦資料、戰鬥狀態、怪物 factory、神祇套用、傷害結算、存檔及多人流程。舊 bundle 的 `rt`、`XT`、`cr/P` 只是定位線索，不能假設現在仍相同。
- 優先利用 standalone JS 或既有維護入口；若必須接入打包程式，僅加最小橋接層，不全檔格式化、不改第三方程式碼、不暴露整個遊戲狀態至 window。記錄實際檔案／函式及依賴。
- 如已有 dev 功能，擴充而非重做。不能確認安全的 API 時停在該項，記錄 blocker，不造假技能或直接任意改內部欄位。

## 3. MVP：第一個可用版本

啟動方式提案：本機 loopback (`localhost` / `127.0.0.1` / `[::1]`) 且網址帶 `?dev=1` 才啟用；使用實際本機啟動方式驗證。預設關閉；公開 GitHub Pages、多人／線上模式不啟用。若專案有正式 build flag，優先使用且正式版排除工具；URL 參數本身不是安全邊界。

使用畫面左下角的齒輪圖示按鈕開關面板，不依賴鍵盤快捷鍵；面板顯示 Developer tools — TEST RUN 標記，支援關閉、重開、退出測試。

| 優先 | 功能 | 行為與驗收 |
|---|---|---|
| P0 | 技能選擇 | 從實際已註冊技能動態列出 ID、名稱、職業、等級上限；搜尋與篩選；預設當前職業，可顯示其他職業測試項但不繞過武器等必要限制；不顯示未註冊技能 |
| P0 | 學習／升級／移除 | 呼叫原有 lifecycle；可指定等級（1 到實際 maxLevel），可移除並清除相關 runtime 物件、buff、timer；同技能不重複掛載；滿欄提示先移除，不直接突破欄位限制 |
| P0 | 神祇 | 針對已學技能從合法神祇候選選取、套用及清除；禁止無效技能/神祇組合；重置走既有流程 |
| P0 | 測試怪物 | 由現有怪物資料選種類／數量，使用正式 factory 生成在安全位置；普通怪、精英、Boss（僅已存在類型）；批量上限先設 50 作開發保護，視效能調整 |
| P0 | 自動刷怪開關 | 預設關閉；啟用時阻止測試場次自動生成怪物，不清除現有怪物，仍允許 Dev Mode 手動生成測試怪物；退出時恢復原 factory |
| P0 | 無敵與回復 | 測試模式開關，只保護測試玩家；回滿 HP；關閉後立即恢復正常受傷，不改傷害公式 |
| P0 | 測試角色等級 | 僅在測試 run 設定 Base／Job 等級；遵守目前各自上限、清除部分 EXP 並重算角色屬性，不寫入永久角色進度 |
| P0 | 冷卻測試 | Reset cooldowns 一次清除可重置的技能冷卻；先不做持續零冷卻，避免每 frame 施放及遞迴爆炸 |
| P0 | 清場／重置 | 清除測試生成物並停止測試刷怪；重置統計；必要時重新開測試 run，不能修改正常存檔。正式波次的怪物不能誤刪 |
| P0 | 傷害統計 | 使用現有最終傷害事件，依技能 ID 記錄施放次數、命中、有效傷害、DPS；未知來源單獨列示，不猜歸屬。統計可重置，顯示採樣時長 |
| P1 | 天賦 | 使用現行合法升級／重置流程指定測試天賦點，尊重實際上限和前置；不直接改普通永久進度 |
| P1 | 場景／測試便利 | 暫停正常波次、固定測試靶、可設定冷卻倍率下限、技能輪流試驗、可複製測試摘要；由現有引擎能力決定，非 MVP 阻塞項 |

### 傷害統計口徑

DPS = 自上次重置至目前的實際戰鬥採樣秒數內的有效傷害總和 / 採樣秒數（暫停不計入；0 秒顯示 —）。不得在每個命中時重新起算分母。區別傷害來源（普攻／技能／神祇衍生／DOT），同一次結算只計一次；若 engine 無法辨識衍生來源，列 unknown 並記錄限制。命中次數與施放次數不可混用。UI 每秒更新數次即可，不為每次命中重建 DOM；避免大量事件 log 或無上限資料累積。

## 4. 測試 run 與隔離（必須）

- Dev mode 只允許獨立測試 run，所有正常存檔讀寫／成就／永久資源／排行榜／網路同步均不得受影響；若無法確認隔離，不能開啟會改狀態的功能。若使用獨立 storage namespace，使用明確 `dev` 前綴，不覆蓋或清除正常 key。
- 停用或離開 run 必須清理 debug event listener、計時器、生成物、無敵與冷卻覆寫；正常模式重啟不繼承測試旗標。
- 不使用 `eval`、任意 JS 執行控制台、遠端指令、外部依賴下載、直接無限制修改整個 game state。每個按鈕需檢查當前 run、合法 ID、參數範圍及資源狀態；錯誤以明確訊息顯示，不吞掉例外。
- Dev Mode 可以協助測試尚未完成的技能，但只有在該技能已註冊且通過基本初始化後才能加入；正式 `XT` 暫時不變。若需要獨立測試 registry，必須清楚區隔且正常模式不載入測試技能。禁止用空 callback、假技能、dummy ID 讓 UI 看似正常。

實作註記：測試角色使用保留 ID `dev`；結算只將 Base／Job 等級與 EXP 合併回原角色，不保留 clone，也不寫入測試戰利品、一般倉庫或寵物進度。讀取角色清單時會把舊版誤存 clone 的較高等級合併回唯一同名同職業原角色，再清除 clone。完成或離開測試場次後，會以來源角色 ID 返回 Prontera。

本次角色測試功能：在本機 `?dev=1` 建立器中可選所有一轉及二轉職業，包括一般角色尚未解鎖的職業；新增角色只存在本次頁面記憶體，重新載入即清除，不增加或覆蓋一般角色。直接建立二轉暫存角色時，透過既有轉職轉換保存一轉 Job Lv 50，因此一轉天賦顯示完整 50 點預算；二轉仍從 Job Lv 1 開始。暫存角色不計入永久成就。Dev Mode 面板的 Base／Job 等級控制只修改當前 run 的 `charExp`，檢查當前上限、清除兩種部分 EXP 並重算屬性；它不調整正式角色資料或 run 內的升級等級。

驗證：在隔離的 `127.0.0.1:8766` 訪客存檔以 Base／Job Lv 1 原角色及 Lv 4／7 舊版 `dev` clone 測試後，角色清單只保留原角色且等級為 4／7。完整實戰結算／返回 Prontera 尚未手動驗證；部署檢查因環境缺少 Node.js，未能執行最後的 JavaScript 語法檢查。

角色／等級瀏覽器驗證：在 `127.0.0.1:8766/?dev=1` 建立未解鎖的 Wizard 暫存角色，確認可選取並進入 Prontera Fields 測試 run；重新載入後暫存角色消失，訪客角色數恢復為原有 `2/15`。在 Wizard run 中將 Base／Job 設為 10／12，成功狀態顯示更新；關閉並重開面板仍讀回 10／12。將 Base 設為 999 時拒絕操作並顯示上限錯誤，恢復有效值後仍可正常設定。測試時發現輸入欄位會在失焦時被每幀刷新覆蓋，已加 dirty-input 保護並重新驗證兩個值均能保留。結束時瀏覽器保留在本機測試 run，方便手動查看。

傷害統計實作註記：施放次數以技能 lifecycle 的 `casts` 計數增量為準，命中與有效傷害仍由最終傷害事件記錄。此前觀察到計數器未正確捕捉施放，已修正追蹤方式；修正後的施放數仍待重新進入測試 run 實測。

自動刷怪開關實作註記：Dev Mode 只在本機單人測試場次暫時包裝 `game.spawnEnemy`；開啟時阻止自動波次、Boss 與召喚物生成，保留既有怪物，並允許面板的手動測試怪物生成。關閉開關或清理測試場次時還原原 factory。

自動刷怪開關瀏覽器驗證：清除舊 service worker 快取後，在 `127.0.0.1:8766/?dev=1` 確認面板顯示此選項且預設關閉。測試 run 開始時啟用後，00:09 仍為 0 擊殺；手動生成及清除測試怪物仍可用。關閉後恢復自動生成，00:30 時達 5 擊殺；面板顯示普攻 17 次施放／17 次命中。退出測試 run 時曾出現空白頁，重新載入可回到啟動畫面；目前未確認這是否由本次修改造成，故列為待查限制。`git diff --check` 對本次修改檔案通過；完整 staged 檢查仍在其他既有 bundle 檔案發現尾隨空白。因環境沒有 Node.js，未能執行 JavaScript 語法檢查。

## 5. 驗收清單（Copilot 需逐項記錄實測結果）

- [ ] baseline 正常網址可載入，console 無新增錯誤、正常選角及開局。
- [ ] 正常網址無面板；dev 本機網址可開關面板，正常模式／多人／公開站點不能使用操作。
- [ ] 測試 run 可選現有技能（例如 Bash 或 Double Strafe），升至合法上限、施放、移除、重新加入；不存在 ID 被拒絕。
- [ ] 滿欄、錯誤武器、未開局、非法等級不破壞遊戲；不修改現行職業限制。
- [ ] 可套用／清除一個合法神祇，技能仍可正常施放，無重複效果。
- [ ] 可生成普通怪／Boss，清除測試怪物，無敵開關、回滿 HP、一次性冷卻重置可驗證。
- [ ] 傷害統計對一次單體施放、一次多段／範圍、一次持續傷害可比對；重置有效，無重複計算或 NaN。
- [ ] 退出測試 run 後普通模式正常；正常存檔內容與永久進度不變，無 debug 同步或掉落外流。
- [ ] 多次開關面板、開始／退出測試不造成事件重複、計時器殘留或可見性能退化。
- [x] 本機建立器可建立未解鎖職業的暫存角色，重新載入後不保留；Base／Job 等級可獨立設定、讀回，並拒絕超出上限的值。
- [ ] 修改範圍不涉及新技能、正式技能池、天賦內容、數值平衡；已完成職業不回退。

## 6. 建議提交切分與交付

1. `feat(dev): add local-only isolated test mode` — 啟用條件、測試 run 隔離、面板骨架；先驗證普通模式。
2. `feat(dev): add skill and deity test controls` — 技能 lifecycle 與神祇。
3. `feat(dev): add combat sandbox and damage metrics` — 怪物、無敵、重置及統計。
4. 等 MVP 驗收後再加 P1，或開始逐招新技能設計。任何一步壞掉先回退該步；不為追求進度擴大修改範圍。

實作後在本檔補記：HEAD、實際入口／檔案、如何使用、各驗收項結果（PASS/FAIL/未測）、已知限制。不得未測即標 PASS。若沒有瀏覽器測試能力，明確說明並提供人工測試操作。只提交與本任務相關的修改，不清除使用者既有工作。

## 7. 可直接交給 Copilot 的指令

> Read `docs/rework/DEV_MODE.md` and the v0.5 phase lock in `docs/rework/FIRST_JOB_TALENT_REWORK_DETAILED.md`. Inspect the current repository and existing local startup flow. Implement the P0 Dev Mode MVP in small, testable changes, using the existing skill/deity lifecycle and monster/damage hooks. Keep ordinary runs and saves isolated, enable only for local single-player testing, and do not modify official skill pools, class progression, talents, or balance. Reuse existing tools if present. Do not add unimplemented skills or fake registry entries. Run baseline and regression checks after each step; report any unsupported feature or failed test rather than bypassing it. Update DEV_MODE.md with actual implementation and test status. Stop before implementing any new class skills.
