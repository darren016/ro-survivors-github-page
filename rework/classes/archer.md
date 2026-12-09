# 弓箭手（Archer）

狀態：初步技能盤點；詳細重製尚未定案。適用[統一職業成長規則](../CLASS_PROGRESSION.md)。

## 現行一轉技能池

`double_strafe, arrow_shower, arrow_repel, concentration`

來源：目前打包版本 `XT.archer`。

## 已從一轉池移除

arrow_rain（作者新增箭雨）、retreat（撤退）、arcane_shot（秘法射擊）、fire_arrow（火焰箭）

## 保留

double_strafe, arrow_shower, arrow_repel, concentration

## 分支與職業特色（提案）

建議刪除秘法系，縮成精準射擊（雙連矢、心神凝聚）及範圍射擊（Arrow Shower、Arrow Repel）兩系。元素箭矢可由裝備或屬性系統承擔。

## 實作前稽核

Arrow Shower 是官方技能原型，與已移除的作者自創 Arrow Rain 不同。「Total Siege」天賦保留，現在只觸發 Arrow Shower 與 Arrow Repel。

官方技能原型及中文譯名須依選定的 RO 官方版本重新核對；被動、神祇及二轉技能尚未完整盤點。所有技能倍率、冷卻、節點與替代方案均未批准，不應直接交由程式代理自行定案。移除時遵循[技能系統驗收條件](../SKILL_SYSTEM.md)。
