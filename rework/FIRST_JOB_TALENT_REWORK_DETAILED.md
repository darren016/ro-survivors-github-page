# 一轉天賦樹逐節點重製規格（最小變動版）

版本：v0.5｜基準：使用者本輪上傳的 Copilot 更新版；劍士、弓箭手、服事、盜賊、商人已實作（依文件紀錄），法師 v0.4、跆拳、忍者仍為設計；槍手凍結。

來源：使用者上傳 `soul_linker-JI7_ZzFw.js`（本機版本，非 GitHub 舊版本）。只讀靜態解析 `cr` / `P` 註冊，未執行程式。以此文件覆蓋舊 FIRST_JOB_TALENT_REWORK.md 的節點提案；既定職業進程不變。

## v0.5 工作順序與狀態鎖（優先於舊章節）

- 本輪只更新文件。下一個獲准的程式任務為 [Dev Mode MVP](DEV_MODE.md)，不是職業或技能實作；該任務可修改必要的開發工具整合入口，但不得改職業平衡、正式技能池、天賦或新增假技能。
- Dev Mode 驗收後，逐招設計、批准、獨立實作並測試技能，然後才接天賦與正式選技池。既有已實作職業不回退。
- 一轉目標至少 6 個有效可選技能（槍手暫緩；忍者沿用九招方案），不是新增強制欄位；50+50+20 點、二轉 5 格、進階二轉 6 格不變。
- 遊戲目前沒有通用異常狀態系統（使用者說明）；不新增解毒，不假設玩家可中毒，也不移除既有敵人毒傷／冰凍等局部機制。石化需在法師技能規格另行確認可重用的控制機制。
- 以下基準表原樣保留；每職業的 v0.5 增量另列，僅為待批准技能依賴，不是已實作節點。新數值、ID、正式座標、前置及神祇待技能規格批准；已存在的同名被動需改名或轉換，避免雙重加成。
- 更新文件時保留 Copilot 的實作紀錄、測試結果及未完成清單；不要把提案標為已完成。每次實作後更新 canonical 文件及對應職業文件。

## 1. 最小變動原則

- 上傳版本的 `XT` 已移除先前列出的14招，現在只需整理天賦及殘留引用，不重複刪除。
- 保留現成傷害、haste、範圍、命中效果與 callback；僅在技能歸屬錯誤、跨階段特色、前置失效、終極重複時修改。普通原創數值天賦允許存在。
- 一轉50點自由跨樹；row 0–6 對應已投入0、5、10、15、20、25、30點。終極明確標記且為 rank 1；每棵樹可有多個，但每成長階段全樹最多選一個。一轉、二轉選擇獨立，進階二轉沿用二轉組。二轉50點／5格，進階二轉20點／6格。
- 保留原始機制的項目，表中數值是目前程式參數，不是新平衡值。haste 是既有加成參數，不等同實際冷卻減少百分比；Zt 依技能類型可能改射程而非範圍。
- 表中「原 ID」以 `job.branch.key` 表示；row/col 從0開始。劍士、弓箭手、服事、盜賊、商人為上傳文件記載的已實作基準；其他新座標為提案。原有前置若被刪除或移到其他樹，取消或改成同樹的較早節點；不可指向不存在的 ID。
- 既有後續職業 icon 如僅為美術引用，可先保留以減少修改；若名稱直接冒用後續招牌技能則改名。未能取得一轉對應圖示時保留占位，不增加新資產需求。
- 槍手整棵凍結，不改機制／名稱／座標；下文仍列出供稽核。忍者正式新技能需要另外實作，不假裝已有。

## 2. 分支與節點逐項規格

每一列均對應實際來源節點或明確標示新增。原效果欄有少數自訂描述保留西文或符號參數，以免誤譯；實作以原 ID callback 為準。新效果欄為本次設計。

### swordsman

**v0.5 增量（設計／待技能驗收，非已實作）**

目標 6 招：保留現行五招，新增自動狂暴（Auto Berserk，低血量攻擊型 Buff）。沿用 `auto_berserk`、`bloodthirst` 作候選強化，不重建已完成的 23/13 節點。原被動是否改為主動依賴、低血量門檻、減防及冷卻需獨立批准，不重複套用。騎士保留雙手劍、長矛與騎乘特色；十字軍保留盾牌、神聖及防禦專精。


狀態：已按本節節點、座標、前置條件及替換效果實作。

#### 1. 劍術（23 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | swordsman.0.tempered → tempered | Filo templado | 3 | 每級 暴擊率 +1% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | swordsman.0.bash_dmg → bash_dmg | Bash mejorado | 5 | bash 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | swordsman.1.brutality → brutality | Brutalidad | 5 | 每級 傷害 +2% | 合併：沿用原效果；與劍術共用點數。 | 無 |
| 0,3 / 0 | swordsman.1.relentless → relentless | Filo implacable | 5 | nt 每級傷害 +8% | 合併：沿用原效果；與劍術共用點數。 | 無 |
| 1,0 / 5 | swordsman.0.deep_cut → deep_cut | Tajo profundo | 2 | 每級 暴擊傷害 +10% | 保留：沿用原效果及數值。 | tempered |
| 1,1 / 5 | swordsman.1.charge → charge | Carga | 2 | 每級 移速 +3% | 合併：沿用原效果；與劍術共用點數。 | 無 |
| 1,2 / 5 | swordsman.1.double_slash → double_slash | Doble tajo | 5 | 每級 雙重施放機率 +2% | 合併：沿用原效果；與劍術共用點數。 | 無 |
| 2,0 / 10 | swordsman.0.sword_mastery → sword_mastery | Sword Mastery | 5 | 每級 傷害 +3%；裝備限制 ["검"] | 保留：沿用原效果及數值。 | 無 |
| 2,1 / 10 | swordsman.0.fatal_blow → fatal_blow | Fatal Blow | 3 | Bash tiene un ${5*Math.max(1,t)}% de aturdir. | 保留：沿用原效果及數值。 | bash_dmg |
| 2,2 / 10 | swordsman.0.two_hand → two_hand | Two-Hand Mastery | 5 | 每級 範圍 +4%；裝備限制 ["양손검","양손창"] | 保留：沿用原效果及數值。 | 無 |
| 2,3 / 10 | swordsman.0.magnum_dmg → magnum_dmg | Magnum potenciado | 5 | magnum 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 3,0 / 15 | swordsman.1.frenzy → frenzy | Frenesí | 5 | 每級 近戰ATK +2.5% | 合併：沿用原效果；與劍術共用點數。 | 無 |
| 3,1 / 15 | swordsman.1.auto_berserk → auto_berserk | Auto Berserk | 1 | 原自訂組合節點，依 ID 保留原參數；rank需再核對 | 合併：沿用原效果；與劍術共用點數。 | 無 |
| 3,2 / 15 | swordsman.0.giant_slayer → giant_slayer | Matagigantes | 3 | 每級 對Boss/精英傷害 +4% | 保留：沿用原效果及數值。 | 無 |
| 3,3 / 15 | swordsman.0.magnum_cd → magnum_cd | Magnum rápido | 3 | magnum 每級haste +6% | 保留：沿用原效果及數值。 | magnum_dmg |
| 4,0 / 20 | swordsman.0.weapon_mastery → weapon_mastery | Maestría del arma | 3 | 每級 近戰ATK +3% | 保留：沿用原效果及數值。 | 無 |
| 4,1 / 20 | swordsman.0.coup → coup | Golpe de gracia | 1 | bash 每級數量 +1 | 保留：沿用原效果及數值。 | fatal_blow |
| 4,2 / 20 | swordsman.0.warrior_reach → warrior_reach | Alcance del guerrero | 2 | 每級 近戰射程 +10%、傷害 +2% | 保留：沿用原效果及數值。 | giant_slayer |
| 4,3 / 20 | swordsman.0.magnum_mark → magnum_mark | Llamas de Magnum | 2 | Los enemigos que alcanza Magnum Break reciben un +${5*Math.max(1,t)}% de daño durante 4 s.；開局取得 magnum | 保留：沿用原效果及數值。 | magnum_cd |
| 5,0 / 25 | swordsman.0.lethal → lethal | Precisión letal | 3 | 每級 暴擊率 +1%、暴擊傷害 +5% | 保留：沿用原效果及數值。 | 無 |
| 5,1 / 25 | swordsman.1.bloodthirst → bloodthirst | Sed de sangre | 2 | 每級 低血量流血傷害 +15% | 合併：沿用原效果；與劍術共用點數。 | auto_berserk |
| 5,2 / 25 | swordsman.0.magnum_inferno → magnum_inferno | Magnum infernal | 1 | Magnum Break hace un 75% menos de daño al golpear, pero quema un 250% de su daño normal en 5 s y tiene un 50% más de área. | 保留：沿用原效果及數值。 | 無 |
| 6,1 / 30 | swordsman.0.bowling_bash → bowling_bash | Bash demoledor | 1 | 原自訂組合節點，依 ID 保留原參數；rank需再核對 | 改名：狂擊精通：保留狂擊射程 +30%、周圍敵人承受35%傷害；不用 Bowling Bash 名稱／圖示。 | coup |

預估本樹可投資點數：72（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 防禦（13 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | swordsman.2.hard_skin → hard_skin | Piel dura | 5 | 每級 最大HP% +3% | 保留： | 無 |
| 0,1 / 0 | swordsman.2.stance → stance | Postura firme | 5 | 每級 護甲 +0.4 | 保留： | 無 |
| 0,3 / 0 | swordsman.2.endure_cd → endure_cd | Resistencia | 3 | Endure dura ${Math.max(1,t)} s más. | 保留： | 無 |
| 1,0 / 5 | swordsman.2.recovery → recovery | Recuperación | 3 | 每級 每秒HP回復 +0.24 | 保留： | hard_skin |
| 1,2 / 5 | swordsman.2.provoke_area → provoke_area | Grito de guerra | 3 | provoke 每級範圍或射程 +12% | 保留： | 無 |
| 1,3 / 5 | swordsman.2.endure_heal → endure_heal | Tesón | 2 | Al activar Endure recuperas un ${5*Math.max(1,t)}% de la vida que te falta.；開局取得 endure | 保留： | endure_cd |
| 2,0 / 10 | swordsman.2.moving_recovery → moving_recovery | Moving HP Recovery | 2 | 每級 移動時每秒HP回復 +0.36 | 保留： | recovery |
| 2,1 / 10 | swordsman.2.guard_up → guard_up | Guardia alzada | 3 | Si llevas 3 s sin recibir golpes, el siguiente golpe se reduce un ${15*Math.max(1,t)}%. | 保留： | 無 |
| 2,2 / 10 | swordsman.2.taunt → taunt | Provocación brutal | 2 | Provoke aumenta un +${6*Math.max(1,t)}% más el daño recibido. | 保留： | provoke_area |
| 4,2 / 20 | swordsman.2.presence → presence | Presencia | 2 | 每級 命中暈眩率 +5% | 保留： | 無 |
| 5,0 / 25 | swordsman.2.immovable → immovable | Inamovible | 2 | 每級 靜止每秒HP回復 +0.6 | 保留： | 無 |
| 5,1 / 25 | swordsman.2.wall → wall | Muro | 2 | Cada golpe que recibes te da +${5*Math.max(1,t)}% de daño durante 10 s (se acumula hasta 2 veces). | 保留： | 無 |
| 6,1 / 30 | swordsman.2.last_breath → last_breath | Último aliento | 1 | El golpe que te mataría no entra: te curas toda la vida y haces un +35% de daño durante 30 s. Puede volver a saltar a los 90 s. | 替換：霸體精通：開啟霸體時減傷10%，受擊每次再加5%，最多3層，隨霸體結束清除；不再復活。 | wall |

預估本樹可投資點數：35（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 移除／延後節點（不在新樹出現）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| swordsman.1.quicken | Two-Hand Quicken | 3 | nt 每級haste +10%；裝備限制 ["양손검","양손창"] | 移除：保留給騎士或與既有節點重複；不再提供。 |
| swordsman.1.adrenaline | Adrenalina | 2 | 保留原 stat callback | 移除：保留給騎士或與既有節點重複；不再提供。 |
| swordsman.1.roar | Rugido | 2 | 每級 傷害 +2%、移速 +2% | 移除：保留給騎士或與既有節點重複；不再提供。 |
| swordsman.1.steel_fury | Furia de acero | 2 | +${5*t}% de daño y +${4*t} de Celeridad de los ataques básicos. | 移除：保留給騎士或與既有節點重複；不再提供。 |
| swordsman.1.berserk | Berserk | 1 | 原自訂組合節點，依 ID 保留原參數；rank需再核對 | 移除：保留給騎士或與既有節點重複；不再提供。 |
| swordsman.2.shield_mastery | Maestría con escudo | 3 | 每級 減傷 +2%；需盾牌 | 移除：盾牌專精／信任留給十字軍；非必要。 |
| swordsman.2.faith | Convicción | 5 | 每級 傷害 +5%；裝備限制 ["검","창"] | 移除：盾牌專精／信任留給十字軍；非必要。 |
| swordsman.2.parry | Shield Mastery | 3 | 每級 傷害 +5%；需盾牌 | 移除：盾牌專精／信任留給十字軍；非必要。 |

### mage

狀態：三系方向已由使用者確認；以下逐節點為設計提案，尚未實作或測試。詳見 [mage.md](./classes/mage.md)。

**階段鎖：本輪僅設計天賦，不修改任何遊戲 JS。** 未來技能調整為移除火狩 `sight`、新增範圍石化術 Stone Curse；技能 ID、倍率、冷卻、目標及 Boss 規則尚未定案。現行技能池與所有技能註冊維持不動。下表 `stone_area`、`stone_duration` 是文件中的預留節點，禁止在技能實作完成前註冊至 `cr/P`、顯示於 UI、加入 `start.skill` 或 `mod.skill`；既有 `stone_curse` 天賦與未來主動技能必須區分。火狩相關兩節點暫列待移除，不得在本輪刪除 runtime 引用。不得新增假技能或空 callback 來繞過依賴。

分支索引沿用原火系 0 → 火地、原冰系 1 → 冰雷、原奧術 2 → 念無。下文按使用者指定順序展示；UI 若要換序須與持久化 ID 解耦。跨樹節點日後需遷移舊 ID。各樹可設多個30點終極，但同階段僅能選一個。

#### 1. 冰雷（15 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | mage.1.coldbolt_dmg → coldbolt_dmg | Frío penetrante | 5 | coldbolt 每級傷害 +8% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | mage.1.coldbolt_bolts → coldbolt_bolts | Ráfaga gélida | 2 | coldbolt 每級每目標 +1 bolt | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | mage.2.lightning_dmg → lightning_dmg | Alto voltaje | 5 | lightning 每級傷害 +4% | 搬移：沿用原效果及數值。 | 無 |
| 0,3 / 0 | mage.2.lightning_bolts → lightning_bolts | Ráfaga voltaica | 2 | lightning 每級每目標 +1 bolt | 搬移：沿用原效果及數值。 | 無 |
| 1,0 / 5 | mage.1.freeze → freeze | Congelación | 5 | Tus hechizos de hielo congelan con un +${6*Math.max(1,t)}% de probabilidad. | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | mage.1.glaciation → glaciation | Glaciación | 5 | Frost Diver congela ${Co(.3*Math.max(1,t))} s más. | 保留：沿用原效果及數值。 | 無 |
| 1,2 / 5 | mage.2.storm_dmg → storm_dmg | Tormenta furiosa | 3 | thunderstorm 每級傷害 +5% | 搬移：沿用原效果及數值。 | 無 |
| 1,3 / 5 | mage.1.frost_armor → frost_armor | Armadura de escarcha | 3 | 每級 護甲 +0.5 | 保留：沿用原效果及數值。 | 無 |
| 2,0 / 10 | mage.1.shatter → shatter | Fragmentación | 2 | Los enemigos que alcanzan tus hechizos de hielo reciben un +${5*Math.max(1,t)}% de daño durante 3 s. | 保留：沿用原效果及數值。 | freeze |
| 2,1 / 10 | mage.1.frost_chain → frost_chain | Escarcha en cadena | 2 | frost_diver 每級數量 +1 | 保留：沿用原效果及數值。 | glaciation |
| 2,2 / 10 | mage.2.storm_area → storm_area | Frente tormentoso | 2 | thunderstorm 每級範圍或射程 +10% | 搬移：沿用原效果及數值。 | storm_dmg |
| 3,2 / 15 | mage.2.storm_cd → storm_cd | Tormenta rápida | 3 | +${5*t} de rapidez de casteo en Thunderstorm. | 搬移：沿用原效果及數值。 | storm_area |
| 4,0 / 20 | mage.1.ice_rain → ice_rain | Deep Freeze | 5 | Tus hechizos de hielo hacen un +${20*Math.max(1,t)}% de daño a los enemigos congelados o helados (ralentizados por un hechizo de hielo). | 保留：沿用原效果及數值。 | 無 |
| 5,1 / 25 | mage.1.frost_area → frost_area | Ventisca | 1 | Frost Diver suelta una nova de hielo al impactar que congela a todos los enemigos a 2 m (crece con el área).；開局取得 frost_diver | 保留：沿用現有冰凍術範圍效果與開局技能。 | frost_chain |
| 6,1 / 30 | mage.2.lord_of_storms → lord_of_storms | Electrical Mayhem | 1 | Thunderstorm tiene +40% de área, arrastra a los monstruos hacia su centro y los ralentiza 2 s.；開局取得 thunderstorm | 搬移：改名：雷爆術精通：保留原雷爆術範圍 +40% 與 stormVortex。 | storm_cd |

預估本樹可投資點數：46；不含終極及尚未實作的預留節點為 45 點（僅 rank 加總，仍需檢查前置與門檻可達性）。

#### 2. 火地（17 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | mage.0.firebolt_dmg → firebolt_dmg | Llama viva | 5 | firebolt 每級傷害 +4% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | mage.0.inner_heat → inner_heat | Calor interior | 5 | 每級 暴擊率 +1% | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | mage.0.firebolt_bolts → firebolt_bolts | Ráfaga ígnea | 2 | firebolt 每級每目標 +1 bolt | 保留：沿用原效果及數值。 | 無 |
| 0,3 / 0 | mage.0.warmth → warmth | Calor reconfortante | 5 | 每級 每秒HP回復 +0.2 | 保留：沿用原效果及數值。 | 無 |
| 1,0 / 5 | mage.0.firewall_dmg → firewall_dmg | Muro abrasador | 5 | fire_wall 每級傷害 +4% | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | mage.0.pyro → pyro | Pirotecnia | 2 | 每級 暴擊傷害 +10% | 保留：沿用原效果及數值。 | inner_heat |
| 1,2 / 5 | mage.0.combustion → combustion | Combustión | 3 | Tus hechizos de fuego queman al objetivo: sufre un ${Co(22.5*Math.max(1,t))}% del daño del golpe como fuego durante 10 s (se suma si ya ardía). | 保留：沿用原效果及數值。 | 無 |
| 1,3 / 5 | mage.1.winter_skin → winter_skin | Piel de invierno | 5 | 每級 最大HP +8 | 搬移：改名「大地之韌」，保留最大HP加成。 | 無 |
| 2,0 / 10 | mage.0.firewall_cd → firewall_cd | Muro rápido | 3 | fire_wall 每級haste +6%；開局取得 fire_wall | 保留：沿用原效果及數值。 | firewall_dmg |
| 2,1 / 10 | mage.2.stone_curse → stone_curse | Stone Curse | 3 | 保留原 stat callback | 搬移：現有石化 stat callback 僅在確認不依賴未註冊技能後原樣保留；不得改為新主動石化術的 modifier。後續技能階段才決定是否改為石化術專屬強化。 | 無 |
| 2,2 / 10 | mage.0.firebolt_count → firebolt_count | Fuego múltiple | 1 | Tus hechizos de fuego que eligen objetivo (Fire Bolt, el ataque infusionado de fuego...) alcanzan a 1 enemigo más a la vez. | 保留：沿用原火系目標數效果；已移除的元素灌注不再列入說明。 | combustion |
| 3,1 / 15 | — → stone_area | 石化範圍 | 3 | — | 待設計：未來石化術作用範圍強化；倍率待技能規格核准。 | stone_curse |
| 4,0 / 20 | — → stone_duration | 石化持續 | 3 | — | 待設計：未來石化術控制時間強化；Boss 規則與秒數待定。 | stone_area |
| 4,2 / 20 | mage.0.eternal_fire → eternal_fire | Fuego eterno | 5 | +${5*Math.max(1,t)} de Celeridad en tus hechizos de fuego (también el ataque infusionado de fuego). | 保留：沿用原火系 haste；不復活元素灌注。 | 無 |
| 5,0 / 25 | mage.0.pyromaniac → pyromaniac | Pirómano | 1 | La quemadura de Combustión también puede ser crítica: cada pulso tira su propio crítico. | 保留：沿用原效果及數值。 | 無 |
| 5,3 / 25 | mage.0.heat_wave → heat_wave | Ola de calor | 3 | 每級 範圍 +3% | 保留：沿用原效果及數值。 | 無 |
| 6,1 / 30 | mage.0.meteor → meteor | Fuego gemelo | 1 | Cada hechizo de fuego que lanzas se repite al momento sobre otro objetivo (o, si es de área, sobre otro grupo) con un 20% de su daño: los mismos bolts y efectos. Si no hay otro enemigo, se pierde. | 改名：火箭術精通：僅 Fire Bolt 複製到另一目標，20%原傷；其餘火法不再觸發。 | eternal_fire |

預估本樹可投資點數：55；不含終極及尚未實作的預留節點為 48 點（僅 rank 加總，仍需檢查前置與門檻可達性）。

#### 3. 念無（11 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | mage.2.soul_dmg → soul_dmg | Alma poderosa | 5 | soul_strike 每級傷害 +4% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | mage.1.frost_dmg → frost_dmg | Increase SP Recovery | 5 | 每級 haste +4% | 搬移：保留禪心與通用 haste。 | 無 |
| 0,2 / 0 | mage.2.quick_cast → quick_cast | Conjuro veloz | 5 | 每級 詠唱haste +5% | 保留：沿用原效果及數值。 | 無 |
| 0,3 / 0 | mage.1.energy_coat → energy_coat | Energy Coat | 5 | 每級 減傷 +1.5% | 搬移：保留能量外套減傷。 | 無 |
| 1,0 / 5 | mage.2.soul_count → soul_count | Legión de almas | 2 | +${Math.max(1,t)} ${Math.max(1,t)===1?"alma":"almas"} de Soul Strike sobre cada objetivo. | 保留：沿用原效果及數值。 | soul_dmg |
| 2,1 / 10 | mage.2.napalm_area → napalm_area | Napalm potenciado | 5 | Napalm Beat hace +${4*t}% de daño y tiene +${4*t}% de área. | 保留：沿用原效果及數值。 | 無 |
| 3,0 / 15 | mage.2.soul_split → soul_split | Alma dividida | 5 | Empiezas la partida con Soul Strike. Cada alma de Soul Strike que golpea suelta otra alma hacia otro monstruo cercano, con el ${20*Math.max(1,t)}% de su daño. | 保留：沿用原效果及數值。 | soul_count |
| 4,1 / 20 | mage.2.clearcast → clearcast | Clearcast | 2 | Al lanzar Soul Strike, ${10*Math.max(1,t)}% de probabilidad de reiniciar el enfriamiento de Napalm Beat.；開局取得 napalm | 保留：沿用現有 Soul Strike 與 Napalm Beat 連動，不新增技能。 | napalm_area |
| 5,0 / 25 | mage.2.double_cast → double_cast | Double Casting | 3 | 每級 雙重施放機率 +2% | 改名：連續詠唱：保留通用 doubleChance；不用賢者系技能名稱。 | 無 |
| 5,2 / 25 | mage.2.arcane_power → arcane_power | Poder arcano | 3 | 每級 傷害 +2%、haste +1% | 保留：沿用原效果及數值。 | 無 |
| 6,1 / 30 | mage.2.soul_ward → soul_ward | Escudo de almas | 1 | Cada monstruo que matas con Soul Strike te da un 2% de reducción de daño durante 6 s, acumulable hasta un 20%. | 恢復為本樹唯一30點終極：聖靈召喚精通；沿用原 Soul Strike 擊殺減傷（每次2%，6秒，最多20%），先不增加新機制。 | soul_split |

預估本樹可投資點數：41；不含終極及尚未實作的預留節點為 40 點（僅 rank 加總，仍需檢查前置與門檻可達性）。

#### 移除／延後節點（僅設計，不執行刪除）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| mage.0.sight_count | Más llamas | 3 | sight 每級數量 +1 | 待技能階段移除：火狩專屬，現階段保留 runtime。 |
| mage.0.orbit_flames | Llamas orbitales | 2 | Sight hace +${7*t}% de daño y gira un ${10*t}% más rápido.；開局取得 sight | 待技能階段移除：含開局取得 sight，需與技能池、神祇一起遷移。 |
| mage.1.eternal_winter | Estallido helado | 1 | Cuando muere un enemigo congelado, revienta y hace un ${Math.round(nM.pct*100)}% de su vida máxima a los que tiene a ${Co(nM.r)} m (crece con el área). Es daño de hielo. | 延後：冰雷只保留雷爆術終極；不把死亡冰爆提前加回普通天賦。 |
| mage.0.fire_infusion | Infusión de fuego | 1 | 原元素普攻轉換 | 移除：不將任意武器普攻改為高倍率魔法箭；自動詠唱留給賢者。 |
| mage.0.fire_conduit | Conducto ígneo | 1 | 原跨元素箭術共用強化及開局技能 | 移除：不再共用其他元素箭術的技能等級、神祇及裝備效果；避免削弱元素專精差異。 |
| mage.0.firestorm | Firestorm | 1 | Thunderstorm pasa a ser una tormenta de fuego: tornados de llamas en vez de rayos, y hace un ${Math.round((zT-1)*100)}% más de daño. Es un hechizo de fuego: se lleva los talentos de fuego (Combustión, Fuego múltiple, Fuego eterno...) en vez de los de rayo. | 移除：不把雷爆術轉換成火焰風暴；火系使用原生火術。 |
| mage.1.water_infusion | Infusión de hielo | 1 | 原元素普攻轉換 | 移除：不將任意武器普攻改為高倍率魔法箭；自動詠唱留給賢者。 |
| mage.1.water_conduit | Conducto gélido | 1 | 原跨元素箭術共用強化及開局技能 | 移除：不再共用其他元素箭術的技能等級、神祇及裝備效果；避免削弱元素專精差異。 |
| mage.1.slow | Escarcha persistente | 1 | Fire Bolt y Lightning Bolt se convierten en Cold Bolt: siguen siendo habilidades aparte, pero los tres comparten las mejoras de la partida (cada uno lanza los bolts de todos), los talentos y el Deity de Cold Bolt. Los bolts hacen un 40% menos de daño. | 移除：不把其他元素箭術全面轉成冰箭。 |
| mage.2.wind_infusion | Infusión de rayo | 1 | 原元素普攻轉換 | 移除：不將任意武器普攻改為高倍率魔法箭；自動詠唱留給賢者。 |
| mage.2.wind_conduit | Conducto voltaico | 1 | 原跨元素箭術共用強化及開局技能 | 移除：不再共用其他元素箭術的技能等級、神祇及裝備效果；避免削弱元素專精差異。 |

#### 技能依賴與實作順序（必須遵守）

1. 現階段只核准文件與天賦規格；禁止修改 `XT`、`rt`、技能工廠、技能 ID、冷卻、神祇、開局技能或遊戲 JS。技能池仍是原九招。
2. 下階段先完成石化術的獨立技能規格（範圍石化為已確認方向；傷害、半徑、持續、冷卻、抗性、Boss、神祇均待定），決定不與既有 `stone_curse` 天賦混淆的正式 ID。取得核准後才實作及測試技能註冊、施放、狀態清除、UI、翻譯、圖示、技能選取及存檔。
3. 新技能能獨立運作後才啟用預留天賦；與火狩移除及其所有引用清理一起交付，或透過獨立測試分支分階段交付，任何可玩的中間版本都不得含懸空引用。檢查 `start.skill`、`mod.skill`、`also`、特殊 callback、神祇、技能圖鑑、存檔及技能 ID 遷移。
4. 每次提交啟動本機網頁，檢查瀏覽器 console、選角、天賦 UI、加點與重置、開局、施法與升級選技、舊存檔。出現 undefined skill、缺少前置、載入錯誤或畫面無法啟動時停止後續變動並回退。不得以吞掉例外或假技能掩蓋錯誤。
5. 所有三系測試通過後再做數值平衡。本文件不聲稱已執行測試。

### archer

**v0.5 增量（設計／待技能驗收，非已實作）**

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


#### 1. 精準射擊（17 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | archer.0.owls_eye → owls_eye | Owl's Eye | 5 | 每級 暴擊率 +1% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | archer.0.ds_dmg → ds_dmg | Flechas afiladas | 5 | double_strafe 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | archer.0.bow_mastery → bow_mastery | Maestría con el arco | 3 | nt 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 0,3 / 0 | archer.1.haste → haste | Mente ágil | 5 | 每級 haste +2% | 合併：沿用原效果，整併入射手。 | 無 |
| 1,0 / 5 | archer.0.kiting → kiting | Paso de arquero | 5 | 每級 移速 +2% | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | archer.0.ds_cd → ds_cd | Tensado rápido | 3 | double_strafe 每級haste +5% | 保留：沿用原效果及數值。 | ds_dmg |
| 1,2 / 5 | archer.2.improve_concentration → improve_concentration | Concentración prolongada | 3 | Improve Concentration dura un ${15*t}% más y tiene un ${5*t}% menos de enfriamiento. | 搬移：保留心神凝聚持續與 haste 修正。 | 無 |
| 2,1 / 10 | archer.0.ds_count → ds_count | Salva prolongada | 1 | cg_arrowvulcan 原技能修正 {targets:1} | 保留：沿用原效果及數值。 | ds_cd |
| 2,2 / 10 | archer.0.piercing → piercing | Flecha penetrante | 1 | nt 滿級穿透率+20%，每級均分 | 保留：沿用原效果及數值。 | bow_mastery |
| 3,0 / 15 | archer.0.hunter → hunter | Instinto de cazador | 3 | 每級 對Boss/精英傷害 +4% | 改名：保留對 Boss／精英增傷，改名精準瞄準。 | 無 |
| 3,2 / 15 | archer.0.serrated → serrated | Puntas dentadas | 3 | Tus ataques básicos tienen un +${3*Math.max(1,t)}% de probabilidad de crítico. | 保留：沿用原效果及數值。 | piercing |
| 4,1 / 20 | archer.0.ds_ramp → ds_ramp | Presa marcada | 2 | Los enemigos alcanzados por tus ataques básicos quedan marcados ${Rp.secs} s: Double Strafe les hace un ${Math.round(Rp.dmg*100)*Math.max(1,t)}% más de daño. | 保留：沿用原效果及數值。 | 無 |
| 4,2 / 20 | archer.0.twin_arrows → twin_arrows | Flechas gemelas | 1 | ma_chargearrow 原技能修正 {targets:1} | 保留：沿用原效果及數值。 | serrated |
| 5,0 / 25 | archer.0.vultures_eye → vultures_eye | Vulture's Eye | 2 | 每級 投射物速度 +5% | 保留：沿用原效果及數值。 | 無 |
| 5,2 / 25 | archer.1.flow → flow | Flujo arcano | 5 | 每級 雙重施放機率 +2% | 合併：沿用原效果，整併入射手。 | 無 |
| 5,3 / 25 | archer.0.weak_point → weak_point | Punto débil | 5 | 每級 暴擊傷害 +8% | 保留：沿用原效果及數值。 | 無 |
| 6,1 / 30 | archer.0.strafe_storm → strafe_storm | Tormenta de salvas | 1 | Empiezas la partida con Double Strafe. Cada crítico de tu ataque básico tiene un ${Math.round(vC.chance*100)}% de probabilidad de disparar gratis una salva de Double Strafe sobre ese enemigo con un ${Math.round(vC.dmg*100)}% de su daño, sin gastar su enfriamiento. | 保留：沿用現有暴擊觸發二連矢終極；不增加新弱點機制，先測試。 | ds_ramp |

預估本樹可投資點數：53（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 範圍射擊（12 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,1 / 0 | archer.2.shower_dmg → shower_dmg | Abanico letal | 5 | arrow_shower 每級傷害 +6% | 保留： | 無 |
| 1,3 / 5 | archer.2.repel_dmg → repel_dmg | Flecha cargada | 5 | arrow_repel 每級傷害 +6% | 保留： | 無 |
| 2,0 / 10 | archer.2.siege_stance → siege_stance | Posición de asedio | 5 | Mientras estás quieto, haces un +${3*Math.max(1,t)}% de daño. | 保留： | 無 |
| 2,1 / 10 | archer.2.mark_prey → mark_prey | Marcar presa | 3 | Los que alcanza Arrow Shower reciben un ${5*Math.max(1,t)}% más de daño de todo durante 3 s. | 保留： | shower_dmg |
| 2,3 / 10 | archer.2.repel_cd → repel_cd | Recarga rápida | 3 | arrow_repel 每級haste +6% | 保留： | repel_dmg |
| 3,0 / 15 | archer.2.camouflage → camouflage | Camuflaje | 3 | 每級 減傷 +2% | 保留： | 無 |
| 4,1 / 20 | archer.2.shower_volley → shower_volley | Andanada extra | 1 | arrow_shower 每級數量 +1；開局取得 arrow_shower | 保留： | mark_prey |
| 4,2 / 20 | archer.1.reach → reach | Alcance arcano | 3 | 每級 範圍 +3% | 合併：沿用範圍加成，改名射擊覆蓋。 | 無 |
| 4,3 / 20 | archer.2.repel_wide → repel_wide | Saeta aturdidora | 3 | Arrow Repel tiene un +${8*Math.max(1,t)}% de área y aturde con un ${6*Math.max(1,t)}% de probabilidad.；開局取得 arrow_repel | 保留： | repel_cd |
| 5,0 / 25 | archer.2.field → field | Campo de tiro | 5 | 每級 範圍 +2% | 保留： | 無 |
| 5,3 / 25 | archer.2.arrow_crafting → arrow_crafting | Arrow Crafting | 1 | +10% de daño con las skills de área. | 保留： | 無 |
| 6,1 / 30 | archer.2.siege_rain → siege_rain | Asedio total | 1 | Al lanzar Arrow Shower o Arrow Repel, lanzas gratis la otra sobre otro objetivo (sin gastar su enfriamiento). | 替換：箭雨精通：Arrow Shower 結束後追加一輪（50%傷害，不能再觸發），不再免費施放 Arrow Repel。 | field |

預估本樹可投資點數：38（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 移除／延後節點（不在新樹出現）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| archer.1.insight | Intuición | 5 | 每級 INT +2 | 移除：移除秘法系 INT 天賦。 |

### acolyte

**v0.5 增量（設計／待技能驗收，非已實作）**

維持七招及已實作 14/15/15 節點，Ruwach 保持在祝福系。祭司保留治療／神聖／支援深化；武僧保留氣球、連技、拳術等核心機制。無新增技能任務。


#### 1. 神聖（14 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | acolyte.1.demon_bane → demon_bane | Demon Bane | 5 | 每級 對Boss/不死傷害 +3% | 保留： | 無 |
| 0,1 / 0 | acolyte.1.holy_dmg → holy_dmg | Luz cegadora | 5 | holy_light 每級傷害 +4% | 保留： | 無 |
| 0,2 / 0 | acolyte.1.crucis_dmg → crucis_dmg | Cruz ardiente | 5 | signum_crucis 每級傷害 +6% | 保留： | 無 |
| 1,1 / 5 | acolyte.1.holy_cd → holy_cd | Plegaria rápida | 3 | holy_light 每級haste +5% | 保留： | holy_dmg |
| 1,2 / 5 | acolyte.1.crucis_area → crucis_area | Cruz extendida | 3 | signum_crucis 每級範圍或射程 +8% | 保留： | crucis_dmg |
| 2,0 / 10 | acolyte.1.lex_divina → lex_divina | Lex Divina | 2 | Holy Light aturde 1 s con un ${10*Math.max(1,t)}% de probabilidad. | 保留： | 無 |
| 2,1 / 10 | acolyte.1.holy_count → holy_count | Doble luz | 1 | holy_light 每級數量 +1 | 保留： | holy_cd |
| 3,0 / 15 | acolyte.1.purify → purify | Purificación | 2 | Holy Light, Ruwach y tus ataques básicos hacen un ${Math.round(t*100)}% más de daño a los ralentizados | 保留： | 無 |
| 3,2 / 15 | acolyte.1.condemn → condemn | Condena | 3 | Los que alcanza Signum Crucis reciben además un ${4*Math.max(1,t)}% más de daño de todo durante 2 s. | 保留： | crucis_area |
| 4,0 / 20 | acolyte.1.faith → faith | Fe | 5 | 每級 暴擊率 +1% | 保留： | 無 |
| 4,1 / 20 | acolyte.1.lex_aeterna → lex_aeterna | Lex Aeterna | 3 | Holy Light hace un ${Math.round(t*100)}% más de daño a los marcados por Signum Crucis；開局取得 holy_light | 保留： | holy_count |
| 5,2 / 25 | acolyte.1.crucis_dur → crucis_dur | Suelo consagrado | 3 | Todo tu suelo sagrado (Signum Crucis, Aqua Benedicta y los charcos de Fuente de vida) dura un ${15*Math.max(1,t)}% más. | 保留： | 無 |
| 5,3 / 25 | acolyte.1.judgement → judgement | Juicio | 2 | 每級 暴擊傷害 +10% | 保留： | 無 |
| 6,1 / 30 | acolyte.1.divine_judgement → divine_judgement | Juicio divino | 1 | Empiezas la partida con Signum Crucis. Mientras dura el suelo de Signum Crucis, cada 2 s caen ${Lp} Holy Light sin casteo sobre los ${Lp} enemigos más fuertes que hay dentro del círculo (aunque no lleves Holy Light). Si la llevas, con su daño, su área y sus efectos; siempre ${Lp}, tenga los objetivos que tenga. | 替換：神聖之光精通：Holy Light 命中向周圍2m敵人追加35%原傷，不遞迴；不再使用 Signum Crucis 終極。 | crucis_dur |

預估本樹可投資點數：43（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 祈福（15 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | acolyte.2.mace_mastery → mace_mastery | Mace Mastery | 5 | nt 每級傷害 +6%；裝備限制 Dn | 改名：鈍器熟練：保留原武器限定普攻傷害，不用祭司武器修練名稱。 | 無 |
| 0,2 / 0 | acolyte.2.ruwach_dmg → ruwach_dmg | Orbes ardientes | 5 | ruwach 每級傷害 +5% | 搬移：保留 Ruwach 傷害強化，集中在祝福分支。 | 無 |
| 1,0 / 5 | acolyte.2.bless_proc → bless_proc | Bendición fugaz | 3 | Tus ataques básicos tienen un ${2*Math.max(1,t)}% de probabilidad de lanzarte Blessing (aunque no la hayas aprendido). Mientras dura Blessing, tus ataques básicos tienen un +${2*Math.max(1,t)}% de probabilidad de crítico.；裝備限制 Dn | 改名：戰鬥祈禱：沿用原祝福觸發及暴擊機制。 | mace_mastery |
| 1,1 / 5 | acolyte.2.increase_agi → increase_agi | Increase AGI | 5 | 每級 移速 +1.5%、haste +1% | 保留： | 無 |
| 1,2 / 5 | acolyte.0.bless_dur → bless_dur | Bendición duradera | 3 | Blessing dura un ${15*t}% más. | 搬移：保留既有祝福修正。 | 無 |
| 1,3 / 5 | acolyte.1.decagi_area → decagi_area | Lentitud divina | 2 | decrease_agi 每級範圍或射程 +10% | 保留： | 無 |
| 2,0 / 10 | acolyte.2.holy_sweep → holy_sweep | Barrido sagrado | 1 | 普攻錐形範圍；裝備限制 Dn | 改名：鈍器揮擊：沿用普攻錐形傷害；不生成新主動技能。 | bless_proc |
| 2,1 / 10 | acolyte.2.ruwach_count → ruwach_count | Más orbes | 1 | ruwach 每級數量 +1 | 搬移：保留 Ruwach 數量強化。 | ruwach_dmg |
| 2,3 / 10 | acolyte.1.sin → sin | Peso del pecado | 2 | Decrease AGI ralentiza ${Co(.5*Math.max(1,t))} s más. | 保留： | 無 |
| 3,0 / 15 | acolyte.2.ruwach_cd → ruwach_cd | Orbes veloces | 1 | Los orbes de Ruwach giran un ${15*t}% más rápido.；開局取得 ruwach | 搬移：保留 Ruwach 旋轉速度強化與開局技能。 | ruwach_count |
| 3,2 / 15 | acolyte.0.bless_haste → bless_haste | Bendición compartida | 1 | Blessing da además +${Math.round(t)} de Celeridad mientras dura | 搬移：保留既有祝福修正。 | bless_dur |
| 3,3 / 15 | acolyte.1.zeal → zeal | Celo | 2 | 每級 傷害 +2%、haste +4% | 保留： | 無 |
| 4,3 / 20 | acolyte.1.suffragium → suffragium | Suffragium | 3 | 每級 詠唱haste +5% | 保留： | 無 |
| 5,2 / 25 | acolyte.2.faith_power → faith_power | Fuerza de la fe | 2 | 每級 近戰ATK +6%；裝備限制 Dn | 保留： | 無 |
| 6,1 / 30 | — → blessing_mastery | 祝福精通 | 1 | — | 新增：Blessing 期間普通攻擊傷害+20%；不新增主動技能 | bless_haste |

預估本樹可投資點數：37（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 3. 守護（15 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | acolyte.0.angelus → angelus | Angelus | 5 | 每級 護甲 +0.3 | 保留： | 無 |
| 0,1 / 0 | acolyte.0.heal_dmg → heal_dmg | Sanación divina | 5 | heal 每級傷害 +6% | 保留： | 無 |
| 0,2 / 0 | acolyte.0.aqua_dmg → aqua_dmg | Agua bendita | 5 | aqua_benedicta 每級傷害 +6% | 保留： | 無 |
| 1,0 / 5 | acolyte.0.divine_protection → divine_protection | Divine Protection | 5 | 每級 最大HP +4、減傷 +0.5% | 保留： | 無 |
| 1,1 / 5 | acolyte.0.heal_area → heal_area | Pulso amplio | 3 | heal 每級範圍或射程 +8% | 保留： | heal_dmg |
| 2,1 / 10 | acolyte.0.heal_cd → heal_cd | Heal rápido | 3 | heal 每級haste +6% | 保留： | heal_area |
| 2,2 / 10 | acolyte.0.aqua_area → aqua_area | Charco extenso | 3 | aqua_benedicta 每級範圍或射程 +8% | 保留： | aqua_dmg |
| 3,0 / 15 | acolyte.0.meditatio → meditatio | Meditatio | 3 | 每級 每秒HP回復 +0.3 | 保留： | 無 |
| 3,1 / 15 | acolyte.0.grace_dmg → grace_dmg | Gracia desbordante | 2 | La Gracia de Heal hace un ${Math.round(t*100)}% más de daño | 保留： | 無 |
| 3,2 / 15 | acolyte.0.aqua_heal → aqua_heal | Agua viva | 3 | Aqua Benedicta cura un ${Math.round(t*100)}% más | 保留： | 無 |
| 4,0 / 20 | acolyte.0.assumptio → assumptio | Assumptio | 3 | 每級 減傷 +2% | 保留： | 無 |
| 4,2 / 20 | acolyte.0.aqua_slow → aqua_slow | Charco sagrado | 2 | Aqua Benedicta ralentiza ${Co(.5*Math.max(1,t))} s a los que lo pisan.；開局取得 aqua_benedicta | 保留： | 無 |
| 4,3 / 20 | acolyte.0.mana_recharge → mana_recharge | Mana Recharge | 5 | 每級 haste +2% | 保留： | 無 |
| 5,1 / 25 | acolyte.0.basilica → basilica | Basilica | 3 | Cada Heal que te cura te da +${Math.round(t)} de vida máxima durante 4 s | 保留： | 無 |
| 6,1 / 30 | acolyte.0.fountain → fountain | Fuente de vida | 1 | Empiezas la partida con Heal. Con la vida llena, Heal cae sobre el grupo de enemigos más grande a tiro en vez de sobre ti, y gana mejoras de +objetivo: cada una es un pulso más sobre otro grupo. Cada Heal deja donde cae un charco de Aqua Benedicta, igual que el tuyo (con sus talentos y sus mejoras de la partida), aunque no la lleves. | 保留：沿用現有滿血治癒轉為攻擊的機制；不另造護盾系統。 | basilica |

預估本樹可投資點數：51（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 移除／延後節點（不在新樹出現）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| acolyte.2.iron_hand | Iron Hand | 5 | 每級 暴擊率 +1%；裝備限制 Dn | 移除：武僧招牌技能留給武僧；普通攻擊強化已有其他節點。 |
| acolyte.2.triple_attack | Triple Attack | 5 | 每級 雙重施放機率 +1%；裝備限制 Dn | 移除：武僧招牌技能留給武僧；普通攻擊強化已有其他節點。 |
| acolyte.2.investigate | Investigate | 3 | 每級 對Boss/精英傷害 +4% | 移除：武僧招牌技能留給武僧；普通攻擊強化已有其他節點。 |

### thief

**v0.5 增量（設計／待技能驗收，非已實作）**

目標 7 招：保留施毒、噴砂、隱匿、投石；新增二刀連擊（Double Attack）、偷竊（Steal）、後退迴避（Back Slide）。不加解毒（目前無通用異常系統）。

- 二刀連擊：原作被動改編為占一格的自動主動攻擊，對近敵快速兩段短刀斬擊，短冷卻；不是全技能 doubleChance Buff。可獨立測試命中、兩段傷害、暴擊及觸發事件；不得免費重複施放自身。保留原 `double_attack` 天賦的已實作效果直到新技能驗收，之後改成二刀連擊的專屬強化或改名為通用雙重施放，兩者不重複計算。具體倍率及武器限制待定，優先短刀、非拳刃專屬。毒刃系可提供傷害／haste／命中數強化；不要先賦予刺客拳刃專精或多毒系統。
- 偷竊：對附近敵人取得場內資源，單一敵人／單一時間窗口有上限，不直接複製掉落或永久貨幣；使用現有資源系統優先。放敏捷潛行，接流氓經濟及偷竊特色。
- 後退迴避：受威脅時短暫迴避，優先不強制移動角色；實際觸發條件與位移待技能設計。放敏捷潛行，接短刀／暗影方向；不復活已刪 Shadowstep。
- 一轉仍為毒刃（現15）與敏捷潛行（現18），不拆新樹。新增天賦候選為二刀傷害／haste、偷竊成功率／資源上限、後退迴避 haste／效果時間；待技能規格才定座標、Rank、前置。施毒及隱匿30點終極保留。

二轉刺客已確認三方向：**拳刃、毒、短刀（可沿用現暗影天賦方向）**。拳刃負責暴擊、音速投擲等招牌；毒深化施毒、毒性爆發等；短刀深化二刀連擊、隱匿／暗影連擊。這些是二轉方向而非技能清單批准。三系均可由一轉兩樹自由轉入，不鎖死配點。流氓則保留偷竊、脫裝、抄襲等核心特色。


#### 1. 毒刃（15 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | thief.0.toxicology → toxicology | Toxicología | 5 | 每級 毒傷 +4% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | thief.0.poison → poison | Veneno concentrado | 5 | El veneno de Envenom hace un +${5*Math.max(1,t)}% de daño. | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | thief.1.double_attack → double_attack | Double Attack | 5 | 每級 雙重施放機率 +2% | 合併：沿用原效果，改用一轉名稱／圖示。 | 無 |
| 0,3 / 0 | thief.0.envenom_dmg → envenom_dmg | Hoja tóxica | 3 | 每級 中毒減速 +2% | 保留：沿用原效果及數值。 | 無 |
| 1,0 / 5 | thief.1.thief_eye → thief_eye | Ojo de ladrón | 5 | 每級 暴擊率 +1% | 合併：沿用原效果，改用一轉名稱／圖示。 | 無 |
| 1,1 / 5 | thief.0.envenom_cd → envenom_cd | Puñaladas rápidas | 3 | envenom 每級haste +5% | 保留：沿用原效果及數值。 | 無 |
| 1,2 / 5 | thief.1.dagger → dagger | Maestría con la hoja | 5 | 普攻傷害每級+4%；短劍/拳刃ATK縮放額外+0.05 | 合併：沿用原效果，改用一轉名稱／圖示。 | 無 |
| 1,3 / 5 | thief.0.fumes → fumes | Vapores tóxicos | 5 | 每級 範圍 +2% | 保留：沿用原效果及數值。 | 無 |
| 2,0 / 10 | thief.0.edp → edp | Enchant Deadly Poison | 5 | 每級 毒持續秒數 +1 | 改名：毒素持續：沿用每級毒持續 +1秒；不使用致命塗毒名稱。 | 無 |
| 2,1 / 10 | thief.0.fan → fan | Puñales en abanico | 1 | envenom 每級數量 +1 | 保留：沿用原效果及數值。 | envenom_cd |
| 2,3 / 10 | thief.1.quick_hands → quick_hands | Manos rápidas | 5 | nt 每級haste +2% | 合併：沿用原效果，改用一轉名稱／圖示。 | 無 |
| 3,3 / 15 | thief.0.potent → potent | Venenos potentes | 3 | 每級 毒傷加速結算 +10% | 保留：沿用原效果及數值。 | 無 |
| 5,0 / 25 | thief.1.crit_blow → crit_blow | Filo certero | 2 | 每級 暴擊傷害 +10% | 合併：沿用原效果，改用一轉名稱／圖示。 | 無 |
| 5,1 / 25 | thief.0.poison_react → poison_react | Reacción tóxica | 3 | 每級 中毒易傷 +1% | 保留：沿用原效果及數值。 | 無 |
| 6,1 / 30 | thief.0.venom_splasher → venom_splasher | Venom Splasher | 1 | 中毒敵人死亡時將所有毒素傳給2m內未中毒敵人 | 改名：施毒精通：沿用原中毒死亡傳播機制，限 Envenom 造成的毒，不產生爆炸。 | poison_react |

預估本樹可投資點數：56（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 敏捷潛行（18 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | thief.2.improve_dodge → improve_dodge | Improve Dodge | 5 | 每級 迴避率 +1% | 保留： | 無 |
| 0,1 / 0 | thief.2.stealth → stealth | Sigilo | 5 | 每級 移速 +1.5% | 保留： | 無 |
| 0,2 / 0 | thief.1.sand_cd → sand_cd | Arena a mano | 3 | sand_attack 每級haste +6% | 保留： | 無 |
| 0,3 / 0 | thief.2.hiding_cd → hiding_cd | Ocultación rápida | 3 | hiding 每級haste +6% | 保留： | 無 |
| 1,0 / 5 | thief.2.breath → breath | Respiro | 2 | 每級 每秒HP回復 +0.4 | 保留： | 無 |
| 1,2 / 5 | thief.2.hiding_dur → hiding_dur | Ocultación larga | 3 | El daño de más al salir de Hiding dura un +${15*t}%. | 保留： | hiding_cd |
| 1,3 / 5 | thief.2.opportunist → opportunist | Oportunista | 3 | 每級 haste +2% | 保留： | 無 |
| 2,0 / 10 | thief.2.backslide → backslide | Paso atrás | 3 | 每級 移動時每秒HP回復 +0.2 | 保留： | 無 |
| 2,1 / 10 | thief.1.stone_dmg → stone_dmg | Pedrada | 5 | throw_stone 每級傷害 +6% | 保留： | 無 |
| 2,2 / 10 | thief.1.blind → blind | Ceguera | 3 | Sand Attack ciega ${Co(.5*Math.max(1,t))} s más. | 保留： | sand_cd |
| 2,3 / 10 | thief.2.tough → tough | Piel curtida | 3 | 每級 護甲 +0.4、傷害 +1% | 保留： | 無 |
| 3,2 / 15 | thief.1.sand_area → sand_area | Arena a distancia | 2 | sand_attack 每級範圍或射程 +10%；開局取得 sand_attack | 保留： | blind |
| 4,0 / 20 | thief.1.reflexes → reflexes | Reflejos | 3 | 每級 迴避率 +1% | 保留： | 無 |
| 4,1 / 20 | thief.1.stone_stun → stone_stun | Piedra certera | 2 | Throw Stone hace un +${30*Math.max(1,t)}% de daño y la piedra revienta en esquirlas: los enemigos de alrededor se llevan un ${20*Math.max(1,t)}% del golpe. | 保留： | stone_dmg |
| 4,2 / 20 | thief.2.instinct → instinct | Instinto | 3 | 每級 暴擊率 +2% | 保留： | 無 |
| 5,0 / 25 | thief.2.ambush → ambush | Emboscada | 1 | 暴擊濺射附近敵人 | 保留：沿用暴擊濺射普通天賦。 | instinct |
| 5,1 / 25 | thief.1.stone_count → stone_count | Lluvia de piedras | 1 | rg_flaggraffiti 原技能修正 {count:2}；開局取得 throw_stone | 保留： | stone_stun |
| 6,1 / 30 | — → hiding_mastery | 隱匿精通 | 1 | — | 新增：解除 Hiding 後3秒普攻 haste +15%、暴擊率+10%；不額外施放攻擊 | hiding_dur |

預估本樹可投資點數：51（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 移除／延後節點（不在新樹出現）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| thief.0.venom_mix | Venenos combinados | 1 | 不同技能毒素疊加 | 移除：一轉只有單一施毒來源，保留多毒堆疊給刺客。 |
| thief.1.strip | Strip Armor | 3 | Tus ataques básicos hacen que el enemigo reciba un +${10*Math.max(1,t)}% de daño durante 2 s. | 移除：流氓／刺客特色或重複終極；不再提供。 |
| thief.1.raid | Barrido traicionero | 1 | 普攻錐形範圍；裝備限制 ["단검","카타르"] | 移除：流氓／刺客特色或重複終極；不再提供。 |
| thief.1.gangster | Gangster Paradise | 2 | 每級 傷害 +3% | 移除：流氓／刺客特色或重複終極；不再提供。 |
| thief.1.sonic_blow | Adrenaline Rush | 1 | 施放投石或噴砂後暫時強化兩技 | 移除：流氓／刺客特色或重複終極；不再提供。 |
| thief.2.reject | Reject Sword | 2 | 每級 減傷 +2% | 移除：後續流氓特色；已有生存天賦。 |
| thief.2.preserve | Preserve | 3 | 每級 最大HP +8 | 移除：後續流氓特色；已有生存天賦。 |

### merchant

**v0.5 增量（設計／待技能驗收，非已實作）**

目標 6 招：保留五招，新增改裝手推車（Change Cart，原作外觀改裝改編為暫時強化手推車）。重型傷害／擊退、輕型速度／haste、裝甲防護為候選天賦方向，待確認是否需負重量系統；不先實作新資源模型。沿用現有 23/13 節點，先補足手推車選擇；鐵匠保留鍛造與武器精通、鍊金術師保留藥水與生命體，不提前借用。


#### 1. 商業（23 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | merchant.0.overcharge → overcharge | Overcharge | 5 | 每級 經驗值 +2% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | merchant.2.strength → strength | Fuerza | 5 | 每級 傷害 +2% | 保留： | 無 |
| 0,2 / 0 | merchant.2.mammo_dmg → mammo_dmg | Zeny pesado | 5 | mammonite 每級傷害 +6% | 保留： | 無 |
| 0,3 / 0 | merchant.0.discount → discount | Discount | 5 | 每級 肉類回復 +8% | 保留：沿用原效果及數值。 | 無 |
| 1,0 / 5 | merchant.0.haggle → haggle | Regateo | 5 | 每級 金錢取得 +4% | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | merchant.2.uproar_cd → uproar_cd | Grito frecuente | 3 | crazy_uproar 每級haste +6% | 保留： | 無 |
| 1,2 / 5 | merchant.0.vend_cd → vend_cd | Reposición | 3 | 每級 haste +2% | 保留：沿用原效果及數值。 | 無 |
| 1,3 / 5 | merchant.0.good_eye → good_eye | Buen ojo | 3 | 每級 寶箱折扣 +4% | 保留：沿用原效果及數值。 | 無 |
| 2,0 / 10 | merchant.2.weapon_research → weapon_research | Weapon Research | 3 | nt 每級傷害 +10% | 改名：交易護身：保留普攻傷害加成。 | 無 |
| 2,1 / 10 | merchant.2.mammo_cd → mammo_cd | Golpe rápido | 3 | mammonite 每級haste +5% | 保留： | 無 |
| 2,2 / 10 | merchant.0.investment → investment | Inversión | 3 | 每級 傷害 +4% | 保留：沿用原效果及數值。 | 無 |
| 2,3 / 10 | merchant.0.zeny_slow → zeny_slow | Calderilla | 1 | 每級 免費開箱率 +1% | 保留：沿用原效果及數值。 | good_eye |
| 3,0 / 15 | merchant.2.uproar_dur → uproar_dur | Grito potente | 2 | Crazy Uproar da ${Math.max(1,t)} carga${t>1?"s":""} más. | 保留： | uproar_cd |
| 3,1 / 15 | merchant.2.overthrust → overthrust | Over Thrust | 3 | 每級 雙重施放機率 +2% | 保留： | 無 |
| 3,2 / 15 | merchant.0.vend_dur → vend_dur | Liquidación | 5 | Vending dura un +${5*Math.max(1,t)}%. | 保留：沿用原效果及數值。 | 無 |
| 3,3 / 15 | merchant.0.zeny_cd → zeny_cd | Bolsa amplia | 3 | 每級 最大HP +10、傷害 +2% | 保留：沿用原效果及數值。 | 無 |
| 4,0 / 20 | merchant.0.vend_double → vend_double | Premio doble | 1 | Vending膠囊可雙重施放 | 保留：沿用原效果及數值。 | 無 |
| 4,1 / 20 | merchant.2.hammerfall → hammerfall | Hammer Fall | 5 | Mammonite aturde con un ${5*Math.max(1,t)}% de probabilidad. | 改名：金錢重擊：保留 Mammonite 暈眩機率，不用 Hammer Fall 名稱。 | 無 |
| 4,2 / 20 | merchant.2.crit_hit → crit_hit | Golpe crítico | 2 | 每級 暴擊傷害 +10% | 保留： | 無 |
| 4,3 / 20 | merchant.2.aim → aim | Puntería | 5 | 每級 暴擊率 +1% | 保留： | 無 |
| 5,0 / 25 | merchant.0.vend_efficient → vend_efficient | Carga eficiente | 3 | Las cápsulas de Vending tienen un +${5*Math.max(1,t)}% de doble casteo. | 保留：沿用原效果及數值。 | vend_double |
| 5,2 / 25 | merchant.0.vend_lure → vend_lure | Reclamo | 3 | vending 每級範圍或射程 +8% | 保留：沿用原效果及數值。 | vend_dur |
| 6,2 / 30 | merchant.0.vending → vending | Gran comerciante | 1 | Vending傷害+50%，標記10秒，擊殺多掉金錢；開局取得 vending | 改名：露天商店精通：沿用既有 Vending 終極；優先保留成熟機制，暫不改成金錢攻擊終極。 | vend_lure |

預估本樹可投資點數：77（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 手推車（13 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | merchant.1.pushcart → pushcart | Pushcart | 5 | 每級 移速 +1.5% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | merchant.1.cart_dmg → cart_dmg | Carro pesado | 5 | cart_revolution 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 0,3 / 0 | merchant.1.enlarge_dur → enlarge_dur | Carga máxima | 2 | Enlarge Weight Limit dura un +${15*t}%. | 保留：沿用原效果及數值。 | 無 |
| 1,0 / 5 | merchant.1.reinforced → reinforced | Carro reforzado | 3 | 每級 護甲 +0.4 | 保留：沿用原效果及數值。 | 無 |
| 2,1 / 10 | merchant.1.cart_cd → cart_cd | Ruedas engrasadas | 3 | cart_revolution 每級haste +5% | 保留：沿用原效果及數值。 | cart_dmg |
| 2,3 / 10 | merchant.1.enlarge_cd → enlarge_cd | Carga aligerada | 3 | enlarge_weight 每級haste +6% | 保留：沿用原效果及數值。 | enlarge_dur |
| 3,0 / 15 | merchant.1.axe_mastery → axe_mastery | Maestría con hacha | 2 | 每級 傷害 +5%；裝備限制 ["양손도끼"] | 改名：負重訓練：保留原雙手斧限定傷害；不稱斧修練。 | 無 |
| 3,3 / 15 | merchant.1.momentum → momentum | Momento | 3 | 每級 範圍 +3% | 保留：沿用原效果及數值。 | 無 |
| 4,1 / 20 | merchant.1.rush_knock → rush_knock | Golpe certero | 3 | 每級 暴擊率 +1% | 保留：沿用原效果及數值。 | 無 |
| 4,2 / 20 | merchant.1.cart_count → cart_count | Doble vuelta | 1 | cart_revolution 每級數量 +1 | 保留：沿用原效果及數值。 | 無 |
| 5,2 / 25 | merchant.1.brute → brute | Fuerza bruta | 3 | 每級 最大HP +10 | 保留：沿用原效果及數值。 | 無 |
| 5,3 / 25 | merchant.1.cart_area → cart_area | Carro de largo alcance | 3 | cart_revolution 每級範圍或射程 +6% | 保留：沿用原效果及數值。 | momentum |
| 6,1 / 30 | merchant.1.cart_termination → cart_termination | Cart Termination | 1 | Cart Revolution hace +300% de daño cuando solo alcanza a un enemigo y su carro vuela un +50% más rápido.；開局取得 cart_revolution | 改名：手推車攻擊精通：保留 Cart Revolution 單一目標增傷與速度；不使用 Cart Termination 名稱。 | rush_knock |

預估本樹可投資點數：37（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 移除／延後節點（不在新樹出現）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| merchant.2.hilt | Hilt Binding | 2 | 每級 近戰射程 +5%；普攻錐形 | 移除：鐵匠／神工匠特色留給後續；避免重複終極。 |
| merchant.2.armor_break | Rompecorazas | 3 | 每級 對Boss/不死傷害 +4% | 移除：鐵匠／神工匠特色留給後續；避免重複終極。 |
| merchant.2.adrenaline | Adrenaline Rush | 3 | nt 每級haste +5% | 移除：鐵匠／神工匠特色留給後續；避免重複終極。 |
| merchant.2.melt | Meltdown | 2 | Tus ataques básicos dejan al enemigo fundido ${Co(tl.secs)} s: Mammonite le hace un ${Math.round(tl.dmg*100)*Math.max(1,t)}% más de daño. Mammonite lo deja fundido ${Co(tl.secs)} s para tus ataques básicos, que le hacen un ${Math.round(tl.dmg*100)*Math.max(1,t)}% más. | 移除：鐵匠／神工匠特色留給後續；避免重複終極。 |
| merchant.2.maximize | Maximize Power | 1 | Mammonite耗5金錢，增傷35%，1.5m內15%濺射；開局取得 mammonite | 移除：鐵匠／神工匠特色留給後續；避免重複終極。 |

### taekwon

**v0.5 增量（設計／待技能驗收，非已實作）**

目標 7 招：保留五招，新增 Flying Kick（飛腳踢，突進或殘影攻擊，避免強制移動）與 Mild Wind（溫暖的風，屬性轉換；僅支援實際引擎已有屬性）。飛腳踢放格鬥，溫暖的風放氣功修行；候選傷害、haste、持續與屬性選擇強化。氣功修行30點終極可改為 Mild Wind 精通，替代舊設計，非本輪實作。拳聖保留日月星、悟靈士保留靈魂連結，不提前引入。


#### 1. 旋踢（14 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,1 / 0 | taekwon.0.tornado_dmg → tornado_dmg | Patada huracanada | 5 | tornado_kick 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 1,0 / 5 | taekwon.0.wind → wind | Viento | 3 | 每級 範圍 +2% | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | taekwon.0.tornado_cd → tornado_cd | Giro rápido | 3 | tornado_kick 每級haste +5% | 保留：沿用原效果及數值。 | 無 |
| 1,2 / 5 | taekwon.0.round_dmg → round_dmg | Patada circular | 3 | roundhouse 每級傷害 +8% | 保留：沿用原效果及數值。 | 無 |
| 2,1 / 10 | taekwon.0.dizzy → dizzy | Mareo | 3 | Tornado Kick aturde con un ${4*Math.max(1,t)}% de probabilidad. | 保留：沿用原效果及數值。 | tornado_cd |
| 2,2 / 10 | taekwon.0.round_area → round_area | Gran barrido | 2 | roundhouse 每級範圍或射程 +10% | 保留：沿用原效果及數值。 | round_dmg |
| 2,3 / 10 | taekwon.0.lightness → lightness | Ligereza | 3 | 每級 移速 +1.5% | 保留：沿用原效果及數值。 | 無 |
| 3,0 / 15 | taekwon.0.whirl → whirl | Remolino | 3 | tornado_kick 每級範圍或射程 +8% | 保留：沿用原效果及數值。 | 無 |
| 3,2 / 15 | taekwon.0.round_cd → round_cd | Ritmo circular | 3 | roundhouse 每級haste +6% | 保留：沿用原效果及數值。 | 無 |
| 4,1 / 20 | taekwon.0.storm_eye → storm_eye | Ojo del huracán | 3 | 每級 傷害 +2%、暴擊率 +1% | 保留：沿用原效果及數值。 | dizzy |
| 4,3 / 20 | taekwon.0.gale → gale | Vendaval | 2 | 每級 暴擊傷害 +8% | 保留：沿用原效果及數值。 | 無 |
| 5,0 / 25 | taekwon.0.warm → warm | Warm Wind | 2 | 每級 範圍 +2%、傷害 +2% | 改名：旋踢修練：保留原範圍及傷害。 | 無 |
| 5,1 / 25 | taekwon.0.cyclone → cyclone | Ciclón | 2 | tornado_kick 每級傷害 +10% | 保留：沿用原效果及數值。 | storm_eye |
| 6,1 / 30 | taekwon.0.typhoon → typhoon | Tifón | 1 | tornado_kick 強化 {dmg:.3,area:.2} | 保留：沿用原效果及數值。 | cyclone |

預估本樹可投資點數：38（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 格鬥（16 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | taekwon.1.kihop → kihop | Kihop | 5 | 每級 傷害 +2% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | taekwon.1.heel_dmg → heel_dmg | Talonazo | 5 | heel_drop 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | taekwon.1.fist → fist | Puños de acero | 3 | nt 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | taekwon.1.heel_cd → heel_cd | Ritmo | 3 | heel_drop 每級haste +5% | 保留：沿用原效果及數值。 | 無 |
| 1,2 / 5 | taekwon.1.counter_dmg → counter_dmg | Contragolpe | 3 | counter_kick 每級傷害 +8% | 保留：沿用原效果及數值。 | 無 |
| 1,3 / 5 | taekwon.1.precision → precision | Precisión | 3 | 每級 暴擊率 +1% | 保留：沿用原效果及數值。 | 無 |
| 2,1 / 10 | taekwon.1.concussion → concussion | Conmoción | 3 | Heel Drop aturde ${Co(.3*Math.max(1,t))} s más. | 保留：沿用原效果及數值。 | heel_cd |
| 2,2 / 10 | taekwon.1.counter_cd → counter_cd | Reflejos | 3 | counter_kick 每級haste +6% | 保留：沿用原效果及數值。 | counter_dmg |
| 3,0 / 15 | taekwon.1.vital → vital | Golpe vital | 2 | 每級 暴擊傷害 +10% | 保留：沿用原效果及數值。 | 無 |
| 3,2 / 15 | taekwon.1.counter_area → counter_area | Contraataque amplio | 2 | counter_kick 每級範圍或射程 +10% | 保留：沿用原效果及數值。 | counter_cd |
| 3,3 / 15 | taekwon.1.flying → flying | Patada voladora | 3 | nt 每級haste +5% | 改名：踢擊節奏：保留普攻 haste，不冒稱尚未實作的飛腳。 | 無 |
| 4,1 / 20 | taekwon.1.heel_area → heel_area | Hacha de talón | 2 | heel_drop 每級範圍或射程 +10% | 保留：沿用原效果及數值。 | concussion |
| 4,3 / 20 | taekwon.1.combo → combo | Combo | 3 | 每級 雙重施放機率 +2% | 保留：沿用原效果及數值。 | 無 |
| 5,0 / 25 | taekwon.1.feeling → feeling | Feeling | 2 | 每級 對Boss/不死傷害 +4%、傷害 +1% | 改名：格鬥修練：保留對 Boss／不死增傷及傷害。 | 無 |
| 5,1 / 25 | taekwon.1.devil → devil | Devil | 2 | 每級 暴擊率 +1%、暴擊傷害 +5% | 改名：踢技精準：保留暴擊與暴傷。 | heel_area |
| 6,1 / 30 | taekwon.1.celestial → celestial | Hacha celeste | 1 | heel_drop 強化 {dmg:.35,count:1} | 改名：下段踢精通：保留 Heel Drop 傷害 +35%、次數 +1；不使用天體概念。 | devil |

預估本樹可投資點數：45（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 3. 氣功修行（16 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | taekwon.2.peaceful_break → peaceful_break | Peaceful Break | 5 | 每級 靜止每秒HP回復 +0.6 | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | taekwon.2.tempered → tempered | Cuerpo templado | 5 | 每級 最大HP +6 | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | taekwon.0.mild_wind → mild_wind | Mild Wind | 5 | 每級 範圍 +1.5%、暴擊率 +0.5% | 搬移：沿用現有範圍及暴擊被動；屬性轉換主動技能另案。 | 無 |
| 1,0 / 5 | taekwon.2.breathing → breathing | Respiración | 3 | 每級 每秒HP回復 +0.2 | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | taekwon.2.sprint_cd → sprint_cd | Carrerilla | 3 | sprint 每級haste +6% | 保留：沿用原效果及數值。 | 無 |
| 1,2 / 5 | taekwon.2.guard → guard | Guardia | 3 | 每級 護甲 +0.4 | 保留：沿用原效果及數值。 | 無 |
| 2,1 / 10 | taekwon.2.sprint_dur → sprint_dur | Fondo | 2 | Sprint dura un +${15*t}%. | 保留：沿用原效果及數值。 | sprint_cd |
| 2,2 / 10 | taekwon.2.temper → temper | Temple | 3 | 每級 減傷 +1.5% | 保留：沿用原效果及數值。 | guard |
| 2,3 / 10 | taekwon.2.dodge → dodge | Flee | 3 | 每級 迴避率 +1% | 保留：沿用原效果及數值。 | 無 |
| 3,0 / 15 | taekwon.2.meditation → meditation | Meditación | 2 | 每級 靜止每秒HP回復 +1 | 保留：沿用原效果及數值。 | 無 |
| 3,3 / 15 | taekwon.2.mission → mission | Taekwon Mission | 2 | 每級 經驗值 +3% | 保留：沿用原效果及數值。 | 無 |
| 4,1 / 20 | taekwon.2.stride → stride | Zancada | 2 | 每級 移速 +2% | 保留：沿用原效果及數值。 | sprint_dur |
| 4,2 / 20 | taekwon.2.iron_body → iron_body | Cuerpo de hierro | 2 | 每級 護甲 +0.5、最大HP +5 | 保留：沿用原效果及數值。 | 無 |
| 5,0 / 25 | taekwon.2.comfort → comfort | Comfort | 2 | 每級 減傷 +2%、每秒HP回復 +0.2 | 改名：保留原通用生存／移動數值，使用跆拳修行名稱。 | 無 |
| 5,1 / 25 | taekwon.2.knowledge → knowledge | Knowledge | 2 | 每級 移速 +2%、迴避率 +1% | 改名：保留原通用生存／移動數值，使用跆拳修行名稱。 | stride |
| 6,1 / 30 | taekwon.2.soul_link → soul_link | Soul Link | 1 | 保留原 stat callback | 替換：跑步精通：Sprint 持續 +30%、haste +10；不再有靈魂連結。Mild Wind 主動化後可重新評估終極。 | knowledge |

預估本樹可投資點數：45（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

### ninja

**v0.5 增量（設計／待技能驗收，非已實作）**

目標一轉9招（念＋2飛刀＋3忍刀＋3忍法）。依職業文件既定三階段方案，不另加技能湊數；影狼／朧資源保留類三轉。爆炸苦無與十文字斬仍為候選；不新增通用異常系統作為前置。


#### 1. 飛刀（13 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | ninja.0.dagger_throwing → dagger_throwing | Dagger Throwing Practice | 5 | 每級 傷害 +1.5%、投射物速度 +2% | 保留：沿用原效果及數值。 | 無 |
| 0,1 / 0 | ninja.0.shuriken_dmg → shuriken_dmg | Filo de shuriken | 5 | shuriken 每級傷害 +6% | 保留：沿用原效果及數值。 | 無 |
| 0,2 / 0 | ninja.2.kunai_dmg → kunai_dmg | Kunai envenenado | 5 | kunai 每級傷害 +6% | 搬移：沿用苦無強化，移入飛刀系。 | 無 |
| 1,0 / 5 | ninja.0.wrist → wrist | Muñeca firme | 3 | 每級 投射物速度 +3% | 保留：沿用原效果及數值。 | 無 |
| 1,1 / 5 | ninja.0.shuriken_cd → shuriken_cd | Lanzamiento rápido | 3 | shuriken 每級haste +5% | 保留：沿用原效果及數值。 | 無 |
| 1,2 / 5 | ninja.2.kunai_cd → kunai_cd | Mano rápida | 3 | kunai 每級haste +5% | 搬移：沿用苦無強化，移入飛刀系。 | 無 |
| 2,0 / 10 | ninja.2.kunai_count → kunai_count | Más kunais | 2 | kunai 每級數量 +1 | 搬移：沿用苦無強化，移入飛刀系。 | kunai_cd |
| 2,1 / 10 | ninja.0.shuriken_count → shuriken_count | Más shurikens | 2 | shuriken 每級數量 +1 | 保留：沿用原效果及數值。 | shuriken_cd |
| 3,0 / 15 | ninja.0.pierce → pierce | Shuriken perforante | 2 | shuriken 滿級穿透率+20%，每級均分 | 保留：沿用原效果及數值。 | 無 |
| 3,1 / 15 | — → throwing_practice | 飛刀修練 | 3 | — | 新增：飛刀與手裡劍傷害每級+4%；沿用通用技能修正 | kunai_dmg |
| 4,0 / 20 | ninja.2.kunai_poison → kunai_poison | Veneno ninja | 3 | Throw Kunai envenena +${Co(1.5*Math.max(1,t))} de daño por segundo. | 搬移：沿用苦無強化，移入飛刀系。 | kunai_count |
| 4,1 / 20 | ninja.0.barrage → barrage | Andanada | 3 | 每級 傷害 +2%、投射物速度 +2% | 保留：沿用原效果及數值。 | shuriken_count |
| 6,1 / 30 | ninja.0.blaze_shuriken → blaze_shuriken | Blaze Shuriken | 1 | shuriken 強化 {dmg:.3,count:1} | 替換：念・投擲連擊：念啟動期間，每5次飛刀／手裡劍命中追加一枚對應投射物（50%原傷；不遞迴）。 | barrage |

預估本樹可投資點數：40（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 忍刀（14 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | ninja.2.cicada → cicada | Cicada Skin Shed | 5 | 每級 迴避率 +1% | 保留： | 無 |
| 0,1 / 0 | — → mist_slash_dmg | 霧割強化 | 5 | — | 新增：霧割傷害每級+6% | 無 |
| 0,2 / 0 | — → shadow_slash_dmg | 影子切強化 | 5 | — | 新增：影子切傷害每級+6% | 無 |
| 1,0 / 5 | ninja.2.wind_feet → wind_feet | Pies de viento | 3 | 每級 移速 +1.5% | 保留： | 無 |
| 1,1 / 5 | — → mist_slash_cd | 霧割迅捷 | 3 | — | 新增：霧割 haste 每級+5% | mist_slash_dmg |
| 1,2 / 5 | ninja.2.vital_point → vital_point | Punto vital | 3 | 每級 暴擊率 +1% | 保留： | 無 |
| 2,1 / 10 | — → shadow_slash_cd | 影子切迅捷 | 3 | — | 新增：影子切 haste 每級+5% | shadow_slash_dmg |
| 2,2 / 10 | ninja.2.lethal → lethal | Golpe letal | 2 | 每級 暴擊傷害 +10% | 保留： | vital_point |
| 2,3 / 10 | ninja.2.illusion → illusion | Ilusión | 3 | 每級 雙重施放機率 +1.5% | 保留： | 無 |
| 3,0 / 15 | ninja.2.shadow → shadow | Sombra | 2 | 每級 迴避率 +1.5% | 保留： | 無 |
| 3,2 / 15 | ninja.2.mist → mist | Kasumikiri | 2 | Throw Kunai ciega ${Co(.5*Math.max(1,t))} s. | 替換：霧割致盲：將原苦無致盲改綁正式霧割，每級0.5秒，2級。 | 無 |
| 3,3 / 15 | — → tatami_area | 榻榻米範圍 | 3 | — | 新增：榻榻米攻擊範圍每級+8% | 無 |
| 4,3 / 20 | ninja.2.tatami → tatami | Tatami Gaeshi | 3 | 每級 減傷 +2% | 保留： | 無 |
| 6,1 / 30 | ninja.2.kunai_storm → kunai_storm | Tormenta de kunais | 1 | kunai 強化 {count:2,dmg:.2} | 替換：念・殘影：念啟動期間每3次忍刀技能施放產生一次殘影追加斬擊（50%原傷，不遞迴）。 | tatami |

預估本樹可投資點數：43（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 3. 忍法（13 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | ninja.1.ninja_soul → ninja_soul | Soul | 5 | 每級 傷害 +2.5% | 保留： | 無 |
| 0,1 / 0 | ninja.1.petals_dmg → petals_dmg | Pétalos ardientes | 5 | flaming_petals 每級傷害 +6% | 保留： | 無 |
| 0,2 / 0 | — → freezing_spear_dmg | 冰閃槍強化 | 5 | — | 新增：冰閃槍傷害每級+6% | 無 |
| 0,3 / 0 | — → wind_blade_dmg | 風刃強化 | 5 | — | 新增：風刃傷害每級+6% | 無 |
| 1,0 / 5 | ninja.1.chakra → chakra | Chakra | 3 | 每級 haste +2% | 保留： | 無 |
| 1,1 / 5 | ninja.1.petals_count → petals_count | Más pétalos | 2 | flaming_petals 每級數量 +1 | 保留： | 無 |
| 1,2 / 5 | — → freezing_spear_cd | 冰閃槍迅捷 | 3 | — | 新增：冰閃槍 haste 每級+6% | freezing_spear_dmg |
| 2,1 / 10 | ninja.1.petals_cd → petals_cd | Sellos rápidos | 3 | flaming_petals 每級haste +6% | 保留： | petals_count |
| 2,2 / 10 | — → wind_blade_cd | 風刃迅捷 | 3 | — | 新增：風刃 haste 每級+6% | wind_blade_dmg |
| 2,3 / 10 | ninja.1.expansion → expansion | Expansión | 3 | 每級 範圍 +3% | 保留： | 無 |
| 3,0 / 15 | ninja.1.casting → casting | Sellos de mano | 3 | 每級 詠唱haste +5% | 保留： | 無 |
| 5,1 / 25 | ninja.1.elements → elements | Dominio elemental | 2 | 每級 傷害 +2%、範圍 +2% | 保留： | 無 |
| 6,1 / 30 | ninja.1.raigeki → raigeki | Raigeki | 1 | lightning_strike 強化 {dmg:.3,area:.25} | 替換：念・忍印：念啟動期間基礎忍術命中施加各自元素印，最多3層、持續5秒；後續術式互動另案。 | elements |

預估本樹可投資點數：43（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 移除／延後節點（不在新樹出現）

| 原 ID | 原名稱 | Rank | 原效果 | 處置 |
|---|---|---:|---|---|
| ninja.0.huuma_dmg | Huuma afilado | 3 | huuma 每級傷害 +8% | 延後：類二轉投擲風魔／金錢攻擊解鎖後再配置。 |
| ninja.0.huuma_cd | Huuma rápido | 3 | huuma 每級haste +6% | 延後：類二轉投擲風魔／金錢攻擊解鎖後再配置。 |
| ninja.0.zeny_throw | Zeny Nage | 3 | 每級 金錢取得 +6% | 延後：類二轉投擲風魔／金錢攻擊解鎖後再配置。 |
| ninja.0.huuma_pierce | Huuma perforante | 2 | huuma 滿級穿透率+20%，每級均分 | 延後：類二轉投擲風魔／金錢攻擊解鎖後再配置。 |
| ninja.0.huuma_basic | Huuma al cuerpo | 2 | nt 每級傷害 +8% | 延後：類二轉投擲風魔／金錢攻擊解鎖後再配置。 |
| ninja.0.kunai_rain | Lluvia de kunais | 1 | nt 每級數量 +1 | 移除：普攻額外投射物與正式苦無重複。 |
| ninja.0.giant_wheel | Rueda gigante | 2 | huuma 每級傷害 +12% | 延後：類二轉投擲風魔／金錢攻擊解鎖後再配置。 |
| ninja.1.strike_dmg | Descarga | 5 | lightning_strike 每級傷害 +6% | 延後：雷擊碎類二轉；冰閃槍、爆炎龍獨立技能不可先借用。 |
| ninja.1.strike_area | Campo eléctrico | 3 | lightning_strike 每級範圍或射程 +8% | 延後：雷擊碎類二轉；冰閃槍、爆炎龍獨立技能不可先借用。 |
| ninja.1.strike_cd | Trueno veloz | 3 | lightning_strike 每級haste +6% | 延後：雷擊碎類二轉；冰閃槍、爆炎龍獨立技能不可先借用。 |
| ninja.1.ice | Hyousensou | 2 | Lightning Strike ralentiza ${Co(.5*Math.max(1,t))} s. | 延後：雷擊碎類二轉；冰閃槍、爆炎龍獨立技能不可先借用。 |
| ninja.1.fire_dragon | Dragón de fuego | 2 | flaming_petals 每級傷害 +10% | 延後：雷擊碎類二轉；冰閃槍、爆炎龍獨立技能不可先借用。 |
| ninja.1.exorcism | Exorcismo ninja | 3 | 每級 對Boss/不死傷害 +4% | 延後：保留影狼／朧能力至類三轉。 |
| ninja.1.izayoi | Izayoi | 2 | 每級 詠唱haste +4%、haste +1% | 延後：保留影狼／朧能力至類三轉。 |
| ninja.2.issen | Final Strike | 2 | 每級 暴擊傷害 +10%、傷害 +2% | 延後：一閃類二轉；原數值可留給後續。 |
| ninja.2.yamikumo | Yamikumo | 2 | 每級 暴擊率 +1%、移速 +2% | 延後：影狼／朧技能留類三轉。 |

### gunslinger

**v0.5 增量（設計／待技能驗收，非已實作）**

維持六招，整體凍結；不新增技能、天賦或轉職設計。


#### 1. 手槍（凍結）（15 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | gunslinger.0.chain_action → chain_action | Chain Action | 5 | 每級 雙重施放機率 +2% | 凍結：完全不變。 | 無 |
| 0,1 / 0 | gunslinger.0.triple_dmg → triple_dmg | Balas de punta hueca | 5 | triple_action 每級傷害 +6% | 凍結：完全不變。 | 無 |
| 0,2 / 0 | gunslinger.0.rapid_dmg → rapid_dmg | Gatillo fácil | 3 | rapid_shower 每級傷害 +6% | 凍結：完全不變。 | 無 |
| 1,1 / 5 | gunslinger.0.triple_cd → triple_cd | Recarga rápida | 3 | triple_action 每級haste +5% | 凍結：完全不變。 | 無 |
| 1,2 / 5 | gunslinger.0.rapid_count → rapid_count | Ráfaga larga | 2 | rapid_shower 每級數量 +1 | 凍結：完全不變。 | 無 |
| 1,3 / 5 | gunslinger.0.gun_mastery → gun_mastery | Gatillo rápido | 3 | nt 每級傷害 +6% | 凍結：完全不變。 | 無 |
| 2,1 / 10 | gunslinger.0.triple_count → triple_count | Cargador ampliado | 2 | triple_action 每級數量 +1 | 凍結：完全不變。 | triple_cd |
| 2,2 / 10 | gunslinger.0.rapid_cd → rapid_cd | Fuego continuo | 3 | rapid_shower 每級haste +6% | 凍結：完全不變。 | rapid_count |
| 3,0 / 15 | gunslinger.0.fling → fling | Fling | 2 | Los enemigos que alcanza Triple Action reciben un +${4*Math.max(1,t)}% de daño durante 3 s. | 凍結：完全不變。 | 無 |
| 3,3 / 15 | gunslinger.0.basic_count → basic_count | Disparo doble | 1 | nt 每級數量 +1 | 凍結：完全不變。 | 無 |
| 4,1 / 20 | gunslinger.0.gatling → gatling | Gatling Fever | 3 | 每級 雙重施放機率 +1.5%、傷害 +2% | 凍結：完全不變。 | triple_count |
| 4,2 / 20 | gunslinger.0.adjustment → adjustment | Adjustment | 2 | 每級 迴避率 +1.5% | 凍結：完全不變。 | 無 |
| 5,0 / 25 | gunslinger.0.heat_barrel → heat_barrel | Heat Barrel | 2 | 每級 haste +2%、傷害 +1% | 凍結：完全不變。 | 無 |
| 5,1 / 25 | gunslinger.0.fire_dance → fire_dance | Fire Dance | 2 | rapid_shower 每級傷害 +10% | 凍結：完全不變。 | gatling |
| 6,1 / 30 | gunslinger.0.full_buster → full_buster | Full Buster | 1 | triple_action 強化 {count:2,dmg:.2} | 凍結：完全不變。 | fire_dance |

預估本樹可投資點數：39（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 2. 霰彈（凍結）（16 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | gunslinger.1.madness → madness | Madness Canceller | 5 | 每級 haste +1.5% | 凍結：完全不變。 | 無 |
| 0,1 / 0 | gunslinger.1.spread_dmg → spread_dmg | Perdigones | 5 | spread_attack 每級傷害 +6% | 凍結：完全不變。 | 無 |
| 0,2 / 0 | gunslinger.1.desperado_dmg → desperado_dmg | Desperado letal | 3 | desperado 每級傷害 +6% | 凍結：完全不變。 | 無 |
| 1,0 / 5 | gunslinger.1.vest → vest | Chaleco | 3 | 每級 護甲 +0.4 | 凍結：完全不變。 | 無 |
| 1,1 / 5 | gunslinger.1.spread_area → spread_area | Cono amplio | 3 | spread_attack 每級範圍或射程 +6% | 凍結：完全不變。 | 無 |
| 1,2 / 5 | gunslinger.1.desperado_count → desperado_count | Más ráfagas | 2 | desperado 每級數量 +1 | 凍結：完全不變。 | 無 |
| 2,1 / 10 | gunslinger.1.spread_cd → spread_cd | Bombeo rápido | 3 | spread_attack 每級haste +6% | 凍結：完全不變。 | spread_area |
| 2,2 / 10 | gunslinger.1.desperado_cd → desperado_cd | Desenfunde | 3 | desperado 每級haste +6% | 凍結：完全不變。 | desperado_count |
| 2,3 / 10 | gunslinger.1.tough → tough | Duro | 3 | 每級 最大HP +8 | 凍結：完全不變。 | 無 |
| 3,0 / 15 | gunslinger.1.knockback → knockback | Postas | 2 | Spread Attack ralentiza ${Co(.4*Math.max(1,t))} s. | 凍結：完全不變。 | 無 |
| 3,2 / 15 | gunslinger.1.dust → dust | Dust | 2 | Desperado ciega ${Co(.5*Math.max(1,t))} s. | 凍結：完全不變。 | 無 |
| 4,1 / 20 | gunslinger.1.slug → slug | Slug Shot | 2 | spread_attack 每級傷害 +10% | 凍結：完全不變。 | spread_cd |
| 4,3 / 20 | gunslinger.1.p_alter → p_alter | Platinum Alter | 2 | 每級 減傷 +2%、最大HP +5 | 凍結：完全不變。 | 無 |
| 5,0 / 25 | gunslinger.1.mass_spiral → mass_spiral | Mass Spiral | 2 | 每級 暴擊傷害 +10%、傷害 +1% | 凍結：完全不變。 | 無 |
| 5,1 / 25 | gunslinger.1.banishing → banishing | Banishing Buster | 2 | 每級 範圍 +3%、傷害 +2% | 凍結：完全不變。 | slug |
| 6,1 / 30 | gunslinger.1.last_stand → last_stand | Desperado infinito | 1 | desperado 強化 {dmg:.3,count:1} | 凍結：完全不變。 | banishing |

預估本樹可投資點數：43（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

#### 3. 狙擊（凍結）（16 節點）

| 新位置 / 門檻 | 原 ID / 新 key | 名稱 | Rank | 原效果（每級除非另註） | 處置及新效果 | 新前置 |
|---|---|---|---:|---|---|---|
| 0,0 / 0 | gunslinger.2.single_action → single_action | Single Action | 5 | 每級 傷害 +1.5%、暴擊率 +0.5% | 凍結：完全不變。 | 無 |
| 0,1 / 0 | gunslinger.2.tracking_dmg → tracking_dmg | Bala perforante | 5 | tracking 每級傷害 +6% | 凍結：完全不變。 | 無 |
| 0,2 / 0 | gunslinger.2.snake_eye → snake_eye | Snake Eye | 5 | 每級 投射物速度 +2%、範圍 +1.2% | 凍結：完全不變。 | 無 |
| 1,1 / 5 | gunslinger.2.tracking_cd → tracking_cd | Cerrojo | 3 | tracking 每級haste +5% | 凍結：完全不變。 | 無 |
| 1,2 / 5 | gunslinger.2.drift_dmg → drift_dmg | Granada potente | 3 | ground_drift 每級傷害 +8% | 凍結：完全不變。 | 無 |
| 1,3 / 5 | gunslinger.2.sight → sight | Mira | 3 | 每級 暴擊率 +1% | 凍結：完全不變。 | 無 |
| 2,1 / 10 | gunslinger.2.headshot → headshot | Disparo en la cabeza | 2 | 每級 暴擊傷害 +10% | 凍結：完全不變。 | tracking_cd |
| 2,2 / 10 | gunslinger.2.drift_area → drift_area | Metralla | 2 | ground_drift 每級範圍或射程 +10% | 凍結：完全不變。 | drift_dmg |
| 3,0 / 15 | gunslinger.2.calm → calm | Calma | 3 | 每級 傷害 +2% | 凍結：完全不變。 | 無 |
| 3,2 / 15 | gunslinger.2.drift_cd → drift_cd | Granadas en serie | 3 | ground_drift 每級haste +6% | 凍結：完全不變。 | 無 |
| 3,3 / 15 | gunslinger.2.tracking_count → tracking_count | Doble objetivo | 1 | tracking 每級數量 +1 | 凍結：完全不變。 | 無 |
| 4,1 / 20 | gunslinger.2.bullseye → bullseye | Bull's Eye | 3 | 每級 對Boss/不死傷害 +5% | 凍結：完全不變。 | headshot |
| 4,2 / 20 | gunslinger.2.drift_stun → drift_stun | Onda expansiva | 2 | Ground Drift aturde con un ${5*Math.max(1,t)}% de probabilidad. | 凍結：完全不變。 | 無 |
| 5,0 / 25 | gunslinger.2.magical_bullet → magical_bullet | Magical Bullet | 2 | 每級 傷害 +2%、haste +1% | 凍結：完全不變。 | 無 |
| 5,1 / 25 | gunslinger.2.fallen_angel → fallen_angel | Fallen Angel | 2 | 每級 暴擊率 +1%、暴擊傷害 +5% | 凍結：完全不變。 | bullseye |
| 6,1 / 30 | gunslinger.2.hammer_of_god → hammer_of_god | Hammer of God | 1 | tracking 強化 {count:1,dmg:.3} | 凍結：完全不變。 | fallen_angel |

預估本樹可投資點數：45（不代表可在50點內全點；自訂 callback rank 仍須實作核對）。

## 3. 節點統計

| 職業 | 現有 | 新樹 | 移除／延後 | 新增 |
|---|---:|---:|---:|---:|
| swordsman | 44 | 36 | 8 | 0 |
| mage | 52 | 43 | 11 | 2 |
| archer | 30 | 29 | 1 | 0 |
| acolyte | 46 | 44 | 3 | 1 |
| thief | 39 | 33 | 7 | 1 |
| merchant | 41 | 36 | 5 | 0 |
| taekwon | 46 | 46 | 0 | 0 |
| ninja | 46 | 40 | 16 | 10 |
| gunslinger | 47 | 47 | 0 | 0 |

共稽核 391 個來源節點（含槍手）。上表保留基準／v0.4 規劃統計，未計入 v0.5 新增候選；弓箭手 29 → 40 是獨立增量目標。

## 4. 實作注意事項

- `cr` 以分支索引組成 ID，因此需為舊 ID → 新 ID 建立明確遷移表；保留節點的 rank 並限制至 maxRank，移除節點返還點數；跨分支移動不可直接改陣列順序而不遷移。建議在測試版提供一次免費重置。
- 先完成獲准的新技能獨立測試，再處理前置／座標／技能池／存檔與天賦依賴，最後動數值。逐一核對 `start.skill`、`mod.skill`、`also`、神祇、特殊 `ext`/stat hooks、翻譯、icon、冷卻表及 UI；無效技能不應留在可選池。
- `P` 的兩個前置都必須存在，且同分支、無環；本文件新前置為可直接審查的建議，跨階段前置不能直接沿用。
- 逐一稽核終極 metadata，不由 row6 或 Rank 1 自動推斷；確認每個終極有至少30點可投入前置列，且共用驗證按成長階段跨分支互斥。點數門檻由引擎驗證，不能只看單一節點。
- 既有來源中仍有以下已檢出的失效前置（原檔靜態稽核，不代表全引擎）：未在保留節點中發現。
- 平衡測試：各分支至少測試普通攻擊、清怪、Boss、生存、50點配法；比較未重製版本，尤其雙分支混點及神祇連鎖；新增效果必須有防遞迴限制。
- 這是設計規格，不是程式 patch；未驗證瀏覽器執行、UI 寬度、實際數值、RO 各版本中文名稱及授權。原檔有禁止未經授權修改／散布的聲明，實作與發布前確認權限。
