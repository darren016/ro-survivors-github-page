# 商人（Merchant）

狀態：一轉天賦重製已實作，依[詳細重製規格](../FIRST_JOB_TALENT_REWORK_DETAILED.md)配置。適用[統一職業成長規則](../CLASS_PROGRESSION.md)。

## 現行一轉技能池

`mammonite, cart_revolution, vending, crazy_uproar, enlarge_weight`

來源：目前打包版本 `XT.merchant`。

## 已從一轉池移除

zeny_rain（金錢雨）、cart_rush（手推車衝鋒）

## 保留

mammonite, cart_revolution, vending, crazy_uproar, enlarge_weight

## 現行天賦分支

- **商業（23 節點）**：整合 Vending、zeny、Mammonite、吶喊與普攻強化。
- **手推車（13 節點）**：強化 Cart Revolution、負重與生存。

舊戰鬥分支中保留的節點遷移至商業；Hilt Binding、Armor Break、Adrenaline Rush、Meltdown 與 Maximize Power 已移除。露天商店精通保留 Vending 終極效果；手推車攻擊精通保留 Cart Revolution 單體增傷與速度效果。

Hammer Fall 已改名為金錢重擊，不再借用鐵匠技能名稱；技能池維持 `mammonite, cart_revolution, vending, crazy_uproar, enlarge_weight`。


## v0.5 技能擴充與二轉銜接（待設計／驗收）

目標 6 招：保留五招，新增改裝手推車（Change Cart，原作外觀改裝改編為暫時強化手推車）。重型傷害／擊退、輕型速度／haste、裝甲防護為候選天賦方向，待確認是否需負重量系統；不先實作新資源模型。沿用現有 23/13 節點，先補足手推車選擇；鐵匠保留鍛造與武器精通、鍊金術師保留藥水與生命體，不提前借用。

目前只更新文件；下一個程式任務為 [Dev Mode](../DEV_MODE.md)。技能須先獨立驗收，再接天賦及正式技能池。現行技能池與已實作紀錄不變。
