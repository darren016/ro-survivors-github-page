# 弓箭手（Archer）

狀態：一轉天賦重製已實作，依[詳細重製規格](../FIRST_JOB_TALENT_REWORK_DETAILED.md)配置。適用[統一職業成長規則](../CLASS_PROGRESSION.md)。

## 現行一轉技能池

`double_strafe, arrow_shower, arrow_repel, concentration`

來源：目前打包版本 `XT.archer`。

## 已從一轉池移除

arrow_rain（作者新增箭雨）、retreat（撤退）、arcane_shot（秘法射擊）、fire_arrow（火焰箭）

## 保留

double_strafe, arrow_shower, arrow_repel, concentration

## 現行天賦分支

- **精準射擊（17 節點）**：弓術、普通攻擊、暴擊與 Double Strafe。
- **範圍射擊（12 節點）**：Arrow Shower、Arrow Repel 與範圍強化。

秘法分支已移除。舊版 Siege 配點遷移至範圍射擊；心神凝聚、急速與雙重施放強化則遷移至精準射擊。

## 實作前稽核

Arrow Shower 是官方技能原型，與已移除的作者自創 Arrow Rain 不同。「Total Siege」保留並改為 Arrow Shower 結束後追加一輪 50% 傷害的箭雨，不再免費施放 Arrow Repel，也不會遞迴觸發。

Arcane 分支的 INT 節點不再出現在一轉天賦中。技能池維持 `double_strafe, arrow_shower, arrow_repel, concentration`。


## v0.5 技能擴充與二轉銜接（待設計／驗收）

目標 6 招：保留現行四招，新增蒼鷹之眼（Vulture’s Eye，原被動改為射程／距離增傷 Buff）及製作箭（Arrow Crafting，定期補充特殊箭矢，強化後續攻擊）。原 `vultures_eye`、`arrow_crafting` 是天賦 key，不能直接假定為技能 ID；保留已實作 17/12 節點基準，待技能測試後再處理同名天賦。獵人保留陷阱、獵鷹及專精射擊；詩人／舞孃保留音樂舞蹈、合奏及支援，不提前加入。

增量目標 40 節點（精準 21、範圍 19）。下表為 11 個待設計節點，Rank/效果數值待批准；不加入 runtime。現有 30 點終極不變。新增節點不一定都依賴新技能：通用箭雨／衝鋒箭節點可在後續獨立審核。原射程與製箭被動不得重複計算。

| 分支 | 候選 key（非正式 ID） | 效果 | 前置候選 |
|---|---|---|---|
| 精準 | eye_duration | 蒼鷹之眼持續時間 | 無 |
| 精準 | eye_distance | Buff 期間遠距增傷 | eye_duration |
| 精準 | eye_crit | Buff 期間暴擊率 | eye_duration |
| 精準 | eye_haste | 蒼鷹之眼 haste | eye_distance |
| 範圍 | craft_capacity | 每次製箭數量 | 無 |
| 範圍 | craft_damage | 特殊箭矢傷害 | craft_capacity |
| 範圍 | craft_haste | 製箭 haste | craft_capacity |
| 範圍 | craft_element | 特殊箭矢屬性候選（僅沿用可用機制） | craft_damage |
| 範圍 | shower_coverage | 箭雨範圍 | shower_dmg |
| 範圍 | shower_density | 箭雨投射物數量（不得重複原 volley） | mark_prey |
| 範圍 | repel_force | 衝鋒箭擊退 | repel_dmg |

正式配置前檢查 UI 可用欄寬與 row 0–5 空位、每系30點終極可達性、前置無環；不覆蓋現有座標。製箭的箭種候選：鋼鐵穿透、火燃燒、水減速、風速度、地擊退、銀對不死／惡魔增傷；未支援的狀態或屬性先不實作，先做一種可測箭矢。

目前只更新文件；下一個程式任務為 [Dev Mode](../DEV_MODE.md)。技能須先獨立驗收，再接天賦及正式技能池。現行技能池與已實作紀錄不變。
