# 劍士（Swordsman）

狀態：一轉天賦已依 [FIRST_JOB_TALENT_REWORK_DETAILED.md](../FIRST_JOB_TALENT_REWORK_DETAILED.md) 實作。適用[統一職業成長規則](../CLASS_PROGRESSION.md)。

## 現行一轉技能池

`bash, magnum, provoke, endure, hp_recovery`

來源：目前打包版本 `XT.swordsman`。

## 已從一轉池移除

sword_dance（劍舞）、shield_bash（盾擊）、demoralizing_shout（威嚇怒吼）

## 保留

bash, magnum, provoke, endure, hp_recovery

## 現行天賦分支

- 劍術：23 個節點，合併原武器與狂怒分支。
- 防禦：13 個節點，保留挑釁、霸體及回復方向。
- 移除原狂怒系的 Quicken、Adrenaline、Roar、Steel Fury、Berserk，以及原防禦系的 Shield Mastery、Faith、Parry。
- `bowling_bash` 保留效果但改名為 Bash Mastery，使用 Bash 圖示；`last_breath` 改為 Endure Mastery，不再復活。

舊配點會將保留的狂怒節點併入劍術、將保留的防禦節點移至新的防禦分支；已移除節點的配點會被丟棄。

## 實作備註

霸體精通在 Endure 啟動時增加 10% 減傷；受擊後增加 5% 減傷，最多 3 層，且不會延長 Endure。盾牌攻擊特色保留給十字軍。


## v0.5 技能擴充與二轉銜接（待設計／驗收）

目標 6 招：保留現行五招，新增自動狂暴（Auto Berserk，低血量攻擊型 Buff）。沿用 `auto_berserk`、`bloodthirst` 作候選強化，不重建已完成的 23/13 節點。原被動是否改為主動依賴、低血量門檻、減防及冷卻需獨立批准，不重複套用。騎士保留雙手劍、長矛與騎乘特色；十字軍保留盾牌、神聖及防禦專精。

目前只更新文件；下一個程式任務為 [Dev Mode](../DEV_MODE.md)。技能須先獨立驗收，再接天賦及正式技能池。現行技能池與已實作紀錄不變。
