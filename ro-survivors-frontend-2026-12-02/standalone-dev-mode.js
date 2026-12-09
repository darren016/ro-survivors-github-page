const MAX_MONSTERS_PER_BATCH = 50;
const DOT_HINT = /\b(?:dot|tick|burn|poison|bleed)\b/i;

export function isLocalDevModeRequested(location = globalThis.location) {
  if (!location) return false;
  const host = String(location.hostname ?? "").toLowerCase();
  return ["localhost", "127.0.0.1", "::1", "[::1]"].includes(host)
    && new URLSearchParams(location.search).get("dev") === "1";
}

export function createDevGodModeController(game) {
  const hpDescriptor = Object.getOwnPropertyDescriptor(game, "hp");
  if (!hpDescriptor || !Object.hasOwn(hpDescriptor, "value") || !hpDescriptor.configurable) {
    throw new Error("God Mode cannot attach safely: player HP is not a configurable data property.");
  }
  const originalHurt = game.hurtPlayer;
  if (typeof originalHurt !== "function") {
    throw new Error("God Mode cannot attach safely: incoming damage handler is unavailable.");
  }

  const originalHurtDescriptor = Object.getOwnPropertyDescriptor(game, "hurtPlayer");
  let hp = hpDescriptor.value;
  let enabled = false;
  const damageFrames = [];

  Object.defineProperty(game, "hp", {
    configurable: true,
    enumerable: hpDescriptor.enumerable,
    get: () => hp,
    set: value => {
      const frame = damageFrames[damageFrames.length - 1];
      if (frame?.blockNextLoss && Number.isFinite(value) && value < hp) {
        frame.blockNextLoss = false;
        return;
      }
      hp = value;
    },
  });

  game.hurtPlayer = function devModeHurtPlayer(amount, ...args) {
    damageFrames.push({
      blockNextLoss: this === game && enabled && Number.isFinite(amount) && amount > 0,
    });
    try {
      return originalHurt.call(this, amount, ...args);
    } finally {
      damageFrames.pop();
    }
  };

  return {
    get enabled() { return enabled; },
    setEnabled(value) {
      if (typeof value !== "boolean") throw new TypeError("God Mode must be enabled or disabled with a boolean.");
      enabled = value;
    },
    destroy() {
      enabled = false;
      Object.defineProperty(game, "hp", { ...hpDescriptor, value: hp });
      if (originalHurtDescriptor) Object.defineProperty(game, "hurtPlayer", originalHurtDescriptor);
      else delete game.hurtPlayer;
    },
  };
}

function createMetrics(game, knownSkillIds) {
  const values = new Map();
  let sampledSeconds = 0;
  let lastFrame = performance.now();
  const originalLogDamage = game.logDamage;
  if (typeof originalLogDamage !== "function") {
    throw new Error("Damage metrics cannot attach: final damage logger is unavailable.");
  }

  const entry = (id, category = "unknown") => {
    const key = knownSkillIds.has(id) ? id : "unknown";
    if (!values.has(key)) values.set(key, { casts: 0, hits: 0, damage: 0 });
    const value = values.get(key);
    if (value.category === undefined || value.category === "unknown") value.category = category;
    return value;
  };

  const recordCast = id => { entry(id, "skill").casts++; };
  const recordHit = (source, part, amount, hpBefore) => {
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) return;
    const sourceId = typeof source === "string" ? source : "unknown";
    let category = "unknown";
    if (sourceId === game.basicAttack) category = "basic attack";
    else if (typeof part === "string" && DOT_HINT.test(part)) category = "DOT";
    else if (knownSkillIds.has(sourceId)) {
      category = game.runItems?.deityLevel?.(sourceId) > 0 ? "deity" : "skill";
    }
    const key = knownSkillIds.has(sourceId) ? sourceId : "unknown";
    const actual = Number.isFinite(hpBefore) ? Math.min(amount, Math.max(0, hpBefore)) : amount;
    if (actual <= 0) return;
    const value = entry(key, category);
    value.category = category;
    value.hits++;
    value.damage += actual;
  };

  game.logDamage = function devModeLogDamage(source, part, amount, hpBefore, ...args) {
    recordHit(source, part, amount, hpBefore);
    return originalLogDamage.call(this, source, part, amount, hpBefore, ...args);
  };

  const instrumented = new Map();
  const instrumentSkill = weapon => {
    if (!weapon || instrumented.has(weapon) || typeof weapon.id !== "string") return;
    const methods = {};
    let lastCasts = Number.isFinite(weapon.casts) ? weapon.casts : null;
    for (const name of ["update", "onPlayerHit"]) {
      if (typeof weapon[name] !== "function") continue;
      const original = weapon[name];
      methods[name] = original;
      weapon[name] = function devModeTrackCast(...args) {
        const result = original.apply(this, args);
        const currentCasts = this.casts;
        if (Number.isFinite(currentCasts)) {
          if (lastCasts !== null && currentCasts > lastCasts) {
            for (let count = lastCasts; count < currentCasts; count++) recordCast(this.id);
          }
          lastCasts = currentCasts;
        }
        return result;
      };
    }
    instrumented.set(weapon, methods);
  };

  const reset = () => {
    values.clear();
    sampledSeconds = 0;
    lastFrame = performance.now();
  };
  const update = () => {
    for (const weapon of game.weapons ?? []) instrumentSkill(weapon);
    const now = performance.now();
    if (game.state === "playing") sampledSeconds += Math.max(0, now - lastFrame) / 1000;
    lastFrame = now;
  };
  const snapshot = () => ({
    sampledSeconds,
    values: [...values.entries()].map(([id, value]) => ({ id, ...value })),
  });
  const destroy = () => {
    for (const [weapon, methods] of instrumented) {
      for (const [name, original] of Object.entries(methods)) {
        if (weapon[name]?.name === "devModeTrackCast") weapon[name] = original;
      }
    }
    instrumented.clear();
    if (game.logDamage?.name === "devModeLogDamage") game.logDamage = originalLogDamage;
  };

  return { update, reset, snapshot, destroy };
}

function button(text, label) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = text;
  element.setAttribute("aria-label", label);
  return element;
}

function option(select, value, label) {
  const element = document.createElement("option");
  element.value = value;
  element.textContent = label;
  select.append(element);
}

export function mountDevMode(game, adapters) {
  if (!isLocalDevModeRequested() || game?.devTestRun !== true || game.coop || game.standaloneParty) return null;

  const translate = (english, chinese = english) => adapters.text(english, english, chinese, english, chinese);
  const god = createDevGodModeController(game);
  const knownSkillIds = new Set(adapters.listSkills().map(skill => skill.id));
  if (typeof game.basicAttack === "string") knownSkillIds.add(game.basicAttack);
  const metrics = createMetrics(game, knownSkillIds);
  const root = document.createElement("div");
  root.dataset.roDevMode = "";
  const badge = button("", translate("Open developer tools", "開啟開發者工具"));
  badge.className = "ro-dev-badge";
  badge.title = translate("Open developer tools", "開啟開發者工具");
  const badgeIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  badgeIcon.setAttribute("viewBox", "0 0 24 24");
  badgeIcon.setAttribute("aria-hidden", "true");
  badgeIcon.setAttribute("focusable", "false");
  const gearPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  gearPath.setAttribute("d", "M10 2h4l.7 3.1a7.4 7.4 0 0 1 1.7 1l2.9-1 2 3.4-2.2 2a7.8 7.8 0 0 1 0 2.9l2.2 2-2 3.4-2.9-1a7.4 7.4 0 0 1-1.7 1L14 22h-4l-.7-3.1a7.4 7.4 0 0 1-1.7-1l-2.9 1-2-3.4 2.2-2a7.8 7.8 0 0 1 0-2.9l-2.2-2 2-3.4 2.9 1a7.4 7.4 0 0 1 1.7-1L10 2z");
  gearPath.setAttribute("fill", "none");
  gearPath.setAttribute("stroke", "currentColor");
  gearPath.setAttribute("stroke-width", "1.7");
  gearPath.setAttribute("stroke-linecap", "round");
  gearPath.setAttribute("stroke-linejoin", "round");
  const gearCenter = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  gearCenter.setAttribute("cx", "12");
  gearCenter.setAttribute("cy", "12");
  gearCenter.setAttribute("r", "3");
  gearCenter.setAttribute("fill", "none");
  gearCenter.setAttribute("stroke", "currentColor");
  gearCenter.setAttribute("stroke-width", "1.7");
  badgeIcon.append(gearPath, gearCenter);
  badge.append(badgeIcon);
  const panel = document.createElement("section");
  panel.className = "ro-dev-panel";
  panel.id = "ro-dev-panel";
  panel.hidden = true;
  panel.setAttribute("aria-label", translate("Developer test tools", "開發者測試工具"));
  badge.setAttribute("aria-controls", panel.id);

  const style = document.createElement("style");
  style.dataset.roDevMode = "";
  style.textContent = `
    [data-ro-dev-mode] .ro-dev-badge{position:fixed;left:12px;bottom:12px;z-index:11000;display:grid;place-items:center;width:44px;height:44px;box-sizing:border-box;border:1px solid #f5bb48;border-radius:50%;background:#282016;color:#ffe4a3;padding:0;cursor:pointer}
    [data-ro-dev-mode] .ro-dev-badge svg{display:block;width:22px;height:22px}
    [data-ro-dev-mode] .ro-dev-panel{position:fixed;left:12px;bottom:54px;z-index:11000;width:min(410px,calc(100vw - 24px));max-height:min(78vh,720px);overflow:auto;box-sizing:border-box;padding:14px;border:1px solid #d5a84f;border-radius:12px;background:#171b24;color:#edf2fa;box-shadow:0 12px 40px #0009;font:13px/1.4 system-ui}
    [data-ro-dev-mode] .ro-dev-panel[hidden]{display:none}
    [data-ro-dev-mode] .ro-dev-panel header,[data-ro-dev-mode] .ro-dev-row{display:flex;align-items:center;gap:8px}
    [data-ro-dev-mode] .ro-dev-panel header{justify-content:space-between;margin-bottom:10px}
    [data-ro-dev-mode] .ro-dev-panel h2{margin:0;color:#ffe4a3;font-size:16px}
    [data-ro-dev-mode] .ro-dev-panel section{border-top:1px solid #39404d;margin-top:10px;padding-top:10px}
    [data-ro-dev-mode] .ro-dev-panel label{display:block;margin:6px 0}
    [data-ro-dev-mode] .ro-dev-panel select,[data-ro-dev-mode] .ro-dev-panel input{min-width:0;max-width:100%;padding:5px;border:1px solid #647083;border-radius:5px;background:#242a35;color:inherit}
    [data-ro-dev-mode] .ro-dev-panel select{flex:1}
    [data-ro-dev-mode] .ro-dev-panel button{padding:5px 8px;border:1px solid #647083;border-radius:5px;background:#303846;color:inherit;cursor:pointer}
    [data-ro-dev-mode] .ro-dev-panel button:disabled,[data-ro-dev-mode] .ro-dev-panel input:disabled,[data-ro-dev-mode] .ro-dev-panel select:disabled{opacity:.5;cursor:not-allowed}
    [data-ro-dev-mode] .ro-dev-status{min-height:1.4em;color:#ffcf77}
    [data-ro-dev-mode] .ro-dev-metrics{max-height:150px;overflow:auto;margin:6px 0 0;padding:0;list-style:none}
    [data-ro-dev-mode] .ro-dev-metrics li{display:flex;justify-content:space-between;gap:8px;padding:2px 0;border-bottom:1px solid #343b46;font-variant-numeric:tabular-nums}
    [data-ro-dev-mode] .ro-dev-danger{border-color:#b65757!important;color:#ffc1c1!important}
  `;
  document.head.append(style);

  const header = document.createElement("header");
  const title = document.createElement("h2");
  title.textContent = translate("Developer tools — TEST RUN", "開發者工具 — 測試場次");
  const close = button("×", translate("Close developer tools", "關閉開發者工具"));
  close.addEventListener("click", () => setOpen(false));
  header.append(title, close);
  panel.append(header);

  const status = document.createElement("div");
  status.className = "ro-dev-status";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  const godLabel = document.createElement("label");
  const godToggle = document.createElement("input");
  godToggle.type = "checkbox";
  godToggle.checked = false;
  godLabel.append(godToggle, ` ${translate("God Mode (incoming damage immunity)", "無敵模式（免疫受到的傷害）")}`);
  panel.append(godLabel);
  godToggle.addEventListener("change", () => {
    god.setEnabled(godToggle.checked);
    status.textContent = godToggle.checked
      ? translate("God Mode enabled.", "無敵模式已啟用。")
      : translate("God Mode disabled; normal damage is active immediately.", "無敵模式已關閉，立即恢復正常受傷。");
  });

  const levelSection = document.createElement("section");
  const levelTitle = document.createElement("strong");
  levelTitle.textContent = translate("Character levels", "角色等級");
  const levelRow = document.createElement("div");
  levelRow.className = "ro-dev-row";
  const baseLevelLabel = document.createElement("label");
  baseLevelLabel.textContent = translate("Base level", "Base 等級");
  const baseLevel = document.createElement("input");
  baseLevel.type = "number";
  baseLevel.min = "1";
  baseLevel.step = "1";
  baseLevel.setAttribute("aria-label", translate("Base level", "Base 等級"));
  let baseLevelDirty = false;
  baseLevel.addEventListener("input", () => { baseLevelDirty = true; });
  baseLevelLabel.append(baseLevel);
  const jobLevelLabel = document.createElement("label");
  jobLevelLabel.textContent = translate("Job level", "Job 等級");
  const jobLevel = document.createElement("input");
  jobLevel.type = "number";
  jobLevel.min = "1";
  jobLevel.step = "1";
  jobLevel.setAttribute("aria-label", translate("Job level", "Job 等級"));
  let jobLevelDirty = false;
  jobLevel.addEventListener("input", () => { jobLevelDirty = true; });
  jobLevelLabel.append(jobLevel);
  const setLevels = button(translate("Set levels", "設定等級"), translate("Set character levels", "設定角色等級"));
  setLevels.addEventListener("click", () => runAction(() => {
    adapters.setCharacterLevels(Number(baseLevel.value), Number(jobLevel.value));
    baseLevelDirty = false;
    jobLevelDirty = false;
    return translate("Character levels updated for this test run.", "已更新此測試場次的角色等級。");
  }));
  levelRow.append(baseLevelLabel, jobLevelLabel, setLevels);
  levelSection.append(levelTitle, levelRow);
  panel.append(levelSection);

  const monsterSpawningLabel = document.createElement("label");
  const monsterSpawningToggle = document.createElement("input");
  monsterSpawningToggle.type = "checkbox";
  monsterSpawningToggle.checked = adapters.monsterSpawningStopped();
  monsterSpawningLabel.append(
    monsterSpawningToggle,
    ` ${translate("Stop monster spawning (manual test spawns still work)", "停止怪物生成（仍可手動生成測試怪物）")}`,
  );
  panel.append(monsterSpawningLabel);
  monsterSpawningToggle.addEventListener("change", () => runAction(() => {
    adapters.setMonsterSpawningStopped(monsterSpawningToggle.checked);
    return monsterSpawningToggle.checked
      ? translate("Automatic monster spawning stopped. Existing monsters remain.", "已停止自動生成怪物；現有怪物不受影響。")
      : translate("Automatic monster spawning resumed.", "已恢復自動生成怪物。");
  }));

  const actionSection = document.createElement("section");
  const actionTitle = document.createElement("strong");
  actionTitle.textContent = translate("Player and skills", "角色與技能");
  actionSection.append(actionTitle);
  const healButton = button(translate("Heal to full HP", "回復至滿血"), translate("Heal to full HP", "回復至滿血"));
  healButton.addEventListener("click", () => runAction(() => adapters.heal()));
  actionSection.append(healButton);
  const skillSelect = document.createElement("select");
  skillSelect.setAttribute("aria-label", translate("Registered current-job skills", "目前職業的已註冊技能"));
  const skillLevel = document.createElement("input");
  skillLevel.type = "number";
  skillLevel.min = "1";
  skillLevel.step = "1";
  skillLevel.value = "1";
  skillLevel.setAttribute("aria-label", translate("Skill rank", "技能等級"));
  const setSkill = button(translate("Learn / set rank", "學習／設定等級"), translate("Learn or upgrade skill", "學習或升級技能"));
  const removeSkill = button(translate("Remove", "移除"), translate("Remove selected skill", "移除選取技能"));
  setSkill.addEventListener("click", () => runAction(() => {
    adapters.setSkillLevel(skillSelect.value, Number(skillLevel.value));
    refresh();
    return translate("Skill updated through the registered skill lifecycle.", "已透過正式技能生命週期更新技能。");
  }));
  removeSkill.addEventListener("click", () => runAction(() => {
    adapters.removeSkill(skillSelect.value);
    refresh();
    return translate("Skill removed and its runtime cleanup completed.", "技能已移除並完成執行狀態清理。");
  }));
  const skillRow = document.createElement("div");
  skillRow.className = "ro-dev-row";
  skillRow.append(skillSelect, skillLevel);
  actionSection.append(skillRow, setSkill, removeSkill);
  panel.append(actionSection);

  const deitySection = document.createElement("section");
  const deityTitle = document.createElement("strong");
  deityTitle.textContent = translate("Skill deity", "技能神祇");
  const deitySelect = document.createElement("select");
  deitySelect.setAttribute("aria-label", translate("Eligible learned skills", "符合條件的已學技能"));
  const applyDeity = button(translate("Apply / rank up", "套用／升階"), translate("Apply or rank up deity", "套用或提升神祇階級"));
  const clearDeity = button(translate("Clear deity", "清除神祇"), translate("Clear skill deity", "清除技能神祇"));
  applyDeity.addEventListener("click", () => runAction(() => {
    adapters.setDeity(deitySelect.value);
    refresh();
    return translate("Deity applied using the existing run-item lifecycle.", "已透過既有局內道具生命週期套用神祇。");
  }));
  clearDeity.addEventListener("click", () => runAction(() => {
    adapters.clearDeity();
    refresh();
    return translate("Skill deity cleared.", "技能神祇已清除。");
  }));
  deitySection.append(deityTitle, deitySelect, applyDeity, clearDeity);
  panel.append(deitySection);

  const monsterSection = document.createElement("section");
  const monsterTitle = document.createElement("strong");
  monsterTitle.textContent = translate("Test monsters", "測試怪物");
  const monsterKind = document.createElement("select");
  monsterKind.setAttribute("aria-label", translate("Monster type", "怪物類型"));
  option(monsterKind, "normal", translate("Normal", "普通"));
  option(monsterKind, "elite", translate("Elite", "精英"));
  option(monsterKind, "boss", translate("Boss", "頭目"));
  const monsterSelect = document.createElement("select");
  monsterSelect.setAttribute("aria-label", translate("Existing stage monster", "目前關卡的既有怪物"));
  const monsterCount = document.createElement("input");
  monsterCount.type = "number";
  monsterCount.min = "1";
  monsterCount.max = String(MAX_MONSTERS_PER_BATCH);
  monsterCount.step = "1";
  monsterCount.value = "1";
  monsterCount.setAttribute("aria-label", translate("Monster count (maximum 50)", "怪物數量（最多 50）"));
  const spawn = button(translate("Spawn", "生成"), translate("Spawn test monsters", "生成測試怪物"));
  const clearSpawned = button(translate("Clear test monsters", "清除測試怪物"), translate("Clear only test-spawned monsters", "只清除測試生成的怪物"));
  clearSpawned.addEventListener("click", () => runAction(() => {
    const count = adapters.clearSpawned();
    return translate(`Removed ${count} test-spawned monsters.`, `已清除 ${count} 隻測試生成怪物。`);
  }));
  spawn.addEventListener("click", () => runAction(() => {
    const count = adapters.spawnMonsters(monsterKind.value, monsterSelect.value, Number(monsterCount.value));
    return translate(`Spawned ${count} test monsters.`, `已生成 ${count} 隻測試怪物。`);
  }));
  monsterKind.addEventListener("change", () => refresh());
  const monsterRow = document.createElement("div");
  monsterRow.className = "ro-dev-row";
  monsterRow.append(monsterKind, monsterSelect, monsterCount);
  monsterSection.append(monsterTitle, monsterRow, spawn, clearSpawned);
  panel.append(monsterSection);

  const utilitySection = document.createElement("section");
  const cooldowns = button(translate("Reset cooldowns once", "立即重置冷卻一次"), translate("Reset skill cooldowns once", "重置技能冷卻一次"));
  const resetStats = button(translate("Reset damage stats", "重置傷害統計"), translate("Reset damage statistics", "重置傷害統計"));
  const exit = button(translate("Exit test run", "退出測試場次"), translate("Exit this isolated test run", "退出此隔離測試場次"));
  exit.className = "ro-dev-danger";
  cooldowns.addEventListener("click", () => runAction(() => {
    const count = adapters.resetCooldowns();
    return translate(`Reset ${count} skill cooldown timers.`, `已重置 ${count} 個技能冷卻計時器。`);
  }));
  resetStats.addEventListener("click", () => {
    metrics.reset();
    renderMetrics();
    status.textContent = translate("Damage statistics reset.", "傷害統計已重置。");
  });
  exit.addEventListener("click", () => runAction(() => adapters.exitTestRun()));
  utilitySection.append(cooldowns, resetStats, exit);
  panel.append(utilitySection);

  const metricsSection = document.createElement("section");
  const metricsTitle = document.createElement("strong");
  metricsTitle.textContent = translate("Damage statistics", "傷害統計");
  const metricsTime = document.createElement("div");
  const metricsList = document.createElement("ul");
  metricsList.className = "ro-dev-metrics";
  metricsSection.append(metricsTitle, metricsTime, metricsList);
  panel.append(metricsSection, status);
  root.append(badge, panel);
  document.body.append(root);

  let open = false;
  let destroyed = false;
  let lastMetricsText = "";
  let lastSkillOptions = "";
  let lastDeityOptions = "";
  let lastMonsterOptions = "";
  const setOpen = value => {
    open = value;
    panel.hidden = !open;
    badge.setAttribute("aria-expanded", String(open));
    const label = translate(
      open ? "Close developer tools" : "Open developer tools",
      open ? "關閉開發者工具" : "開啟開發者工具",
    );
    badge.setAttribute("aria-label", label);
    badge.title = label;
  };
  const rebuildOptions = (select, items, previous) => {
    const signature = JSON.stringify(items.map(item => [item.id, item.name, item.maxLevel, item.rank]));
    if (signature === previous) return previous;
    const current = select.value;
    select.replaceChildren();
    for (const item of items) option(select, item.id, item.maxLevel
      ? `${item.name} (${item.id}) · ${item.rank ?? 0}/${item.maxLevel}`
      : `${item.name} (${item.id})`);
    if (items.some(item => item.id === current)) select.value = current;
    return signature;
  };
  const refresh = () => {
    const skills = adapters.listSkills();
    for (const skill of skills) knownSkillIds.add(skill.id);
    lastSkillOptions = rebuildOptions(skillSelect, skills, lastSkillOptions);
    const selectedSkill = skills.find(skill => skill.id === skillSelect.value);
    skillLevel.min = "1";
    skillLevel.max = String(selectedSkill?.maxLevel ?? 1);
    skillLevel.value = String(Math.max(1, Math.min(Number(skillLevel.value) || 1, selectedSkill?.maxLevel ?? 1)));
    removeSkill.disabled = !selectedSkill?.learned || selectedSkill.id === game.basicAttack;
    const deitySkills = adapters.listDeitySkills().map(id => ({
      id, name: adapters.skillName(id), rank: adapters.deityRank(id),
    }));
    lastDeityOptions = rebuildOptions(deitySelect, deitySkills, lastDeityOptions);
    clearDeity.disabled = !adapters.hasDeity();
    applyDeity.disabled = deitySkills.length === 0;
    const monsters = adapters.listMonsters(monsterKind.value);
    lastMonsterOptions = rebuildOptions(monsterSelect, monsters, lastMonsterOptions);
    const active = !destroyed && game.state !== "over";
    const canAct = active && game.state === "playing" && !game.player?.dead;
    godToggle.disabled = !active;
    monsterSpawningToggle.checked = adapters.monsterSpawningStopped();
    monsterSpawningToggle.disabled = !active;
    const levels = adapters.characterLevels();
    baseLevel.max = String(levels.baseMax);
    jobLevel.max = String(levels.jobMax);
    if (!baseLevelDirty) baseLevel.value = String(levels.base);
    if (!jobLevelDirty) jobLevel.value = String(levels.job);
    baseLevel.disabled = !canAct;
    jobLevel.disabled = !canAct;
    setLevels.disabled = !canAct;
    healButton.disabled = !canAct;
    skillSelect.disabled = !canAct || skills.length === 0;
    skillLevel.disabled = !canAct || skills.length === 0;
    setSkill.disabled = !canAct || skills.length === 0;
    removeSkill.disabled = !canAct || removeSkill.disabled;
    deitySelect.disabled = !canAct || deitySkills.length === 0;
    applyDeity.disabled = !canAct || applyDeity.disabled;
    clearDeity.disabled = !canAct || clearDeity.disabled;
    monsterKind.disabled = !canAct;
    monsterSelect.disabled = !canAct || monsters.length === 0;
    monsterCount.disabled = !canAct;
    spawn.disabled = !canAct || monsters.length === 0;
    clearSpawned.disabled = !active || adapters.spawnedCount() === 0;
    cooldowns.disabled = !canAct;
    resetStats.disabled = destroyed;
    exit.disabled = destroyed;
  };
  const renderMetrics = () => {
    if (!open || destroyed) return;
    const data = metrics.snapshot();
    const rows = data.values.sort((a, b) => b.damage - a.damage || a.id.localeCompare(b.id));
    const text = JSON.stringify([Math.floor(data.sampledSeconds * 4) / 4, rows]);
    if (text === lastMetricsText) return;
    lastMetricsText = text;
    metricsTime.textContent = translate(
      `Active sample: ${data.sampledSeconds.toFixed(1)} s · DPS: ${data.sampledSeconds > 0 ? (rows.reduce((sum, row) => sum + row.damage, 0) / data.sampledSeconds).toFixed(1) : "—"}`,
      `有效採樣：${data.sampledSeconds.toFixed(1)} 秒 · DPS：${data.sampledSeconds > 0 ? (rows.reduce((sum, row) => sum + row.damage, 0) / data.sampledSeconds).toFixed(1) : "—"}`,
    );
    metricsList.replaceChildren();
    for (const row of rows.slice(0, 60)) {
      const item = document.createElement("li");
      const name = document.createElement("span");
      const value = document.createElement("span");
      name.textContent = row.category === "unknown" ? row.id : `${row.id} (${row.category})`;
      value.textContent = `${row.casts} casts · ${row.hits} hits · ${Math.round(row.damage)} dmg · ${data.sampledSeconds > 0 ? (row.damage / data.sampledSeconds).toFixed(1) : "—"} DPS`;
      item.append(name, value);
      metricsList.append(item);
    }
  };
  function runAction(action) {
    try {
      const message = action();
      if (typeof message === "string") status.textContent = message;
      refresh();
    } catch (error) {
      console.error("[dev-mode]", error);
      status.textContent = error instanceof Error ? error.message : String(error);
    }
  }
  badge.addEventListener("click", () => setOpen(!open));

  refresh();
  const timer = window.setInterval(() => {
    if (destroyed) return;
    try {
      metrics.update();
      refresh();
      renderMetrics();
    } catch (error) {
      console.error("[dev-mode]", error);
      status.textContent = error instanceof Error ? error.message : String(error);
    }
  }, 250);
  setOpen(false);

  return {
    update: refresh,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      window.clearInterval(timer);
      try {
        adapters.clearSpawned();
      } finally {
        metrics.destroy();
        god.destroy();
        root.remove();
        style.remove();
      }
    },
  };
}

export { MAX_MONSTERS_PER_BATCH };
