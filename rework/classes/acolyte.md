# 服事（Acolyte）

狀態：一轉天賦重製已實作，依[詳細重製規格](../FIRST_JOB_TALENT_REWORK_DETAILED.md)配置。適用[統一職業成長規則](../CLASS_PROGRESSION.md)。

## 現行一轉技能池

`heal, holy_light, ruwach, decrease_agi, signum_crucis, aqua_benedicta, blessing`

來源：目前打包版本 `XT.acolyte`。

## 已從一轉池移除

holy_smite（神聖重擊）

## 保留

heal, holy_light, ruwach, decrease_agi, signum_crucis, aqua_benedicta, blessing

## 現行天賦分支

- **神聖（14 節點）**：Holy Light 與 Signum Crucis。
- **祝福（15 節點）**：整合 Ruwach、鈍器普攻、Blessing 與 Increase AGI 強化；祝福精通只在 Blessing 期間提高普攻傷害。
- **守護（15 節點）**：Heal、Aqua Benedicta 與防護。

舊配點依節點 key 遷移到新分支；Ruwach 的傷害、數量與旋轉速度強化移到祝福分支，包含前一版已存配點；舊 Divine Judgement 配點會遷移到新的神聖之光精通。移除的 Iron Hand、Triple Attack、Investigate 不保留。神聖之光精通使 Holy Light 命中時對 2 公尺內敵人追加原傷害的 35%，且不會遞迴觸發；不再自動學習 Signum Crucis。

holy_smite 及其直接、依賴天賦已從新一轉內容移除。技能池仍只包含已保留的一轉技能。


## v0.5 技能擴充與二轉銜接（待設計／驗收）

維持七招及已實作 14/15/15 節點，Ruwach 保持在祝福系。祭司保留治療／神聖／支援深化；武僧保留氣球、連技、拳術等核心機制。無新增技能任務。

目前只更新文件；下一個程式任務為 [Dev Mode](../DEV_MODE.md)。技能須先獨立驗收，再接天賦及正式技能池。現行技能池與已實作紀錄不變。
