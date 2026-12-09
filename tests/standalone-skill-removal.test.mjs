import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const soulLinkerPath = "../ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js";
const mainPath = "../ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js";
const soulLinker = readFileSync(new URL(soulLinkerPath, import.meta.url), "utf8");
const main = readFileSync(new URL(mainPath, import.meta.url), "utf8");

const removedSkills = [
  "sword_dance",
  "arrow_rain",
  "retreat",
  "arcane_shot",
  "fire_arrow",
  "holy_smite",
  "zeny_rain",
  "cart_rush",
  "shield_bash",
  "demoralizing_shout",
  "poison_bomb",
  "shadowstep",
  "fan_of_knives",
  "caltrops",
];

const removedTalents = [
  "dance_dmg", "dance_area", "dance_cd", "dance_finale",
  "retreat_cd", "covering_fire", "arcane_dmg", "pulse_area", "live_flame",
  "fire_area", "fire_targets", "arcane_surge", "gravity", "elemental_focus",
  "embers", "arcane_twin", "convergence", "rain_dmg", "more_arrows",
  "weighted", "smite_dmg", "fervor", "smite_cd", "blessed_hand",
  "holy_rhythm", "light_strike", "zeny_count", "zeny_self", "zeny_mark",
  "zeny_pierce", "rush_dmg", "rush_cd", "rush_stun", "shield_bash_dmg",
  "shield_bash_reach", "bulldozer", "shout_weaken", "shout_dread",
  "bomb_area", "bomb_cd", "toxin", "bomb_count", "step_cd", "step_dur",
  "dimension_door", "cloaking", "shadow_fan", "fan_dmg", "fan_area",
  "caltrop_count", "caltrop_dur", "mammo_area",
];

const staleBranchDescriptions = [
  "Basic attack, crits, Double Strafe and Retreat.",
  "Haste, area, Arcane Shot and Fire Arrow.",
  "Arrow Shower, Arrow Rain and Arrow Repel: hold your ground and cover the field in arrows.",
  "Arrow Shower, Arrow Rain, Arrow Repel and survival.",
  "Holy Smite, mace, knuckle or book attacks and Ruwach: the build that leads to the Monk.",
  "Envenom, Poison Bomb and poisons that rot the horde.",
  "Hiding, Shadowstep and Caltrops: escape and never fall.",
  "Zeny Rain, Vending and zeny: money as a weapon.",
  "Cart Revolution and Cart Rush: the cart as weapon and shield.",
];

function classSkills(source, job) {
  const pool = source.match(/XT=(\{[\s\S]*?\});function PQ/);
  assert.ok(pool, "first-job skill pool is present");
  const entry = pool[1].match(new RegExp(`\\b${job}:\\[([^\\]]*)\\]`));
  assert.ok(entry, `${job} skill pool is present`);
  return [...entry[1].matchAll(/"([^"]+)"/g)].map((match) => match[1]);
}

test("removed skills and their talent nodes are excluded from shipped first-job content", () => {
  const expectedPoolSizes = {
    swordsman: 5,
    mage: 9,
    archer: 4,
    acolyte: 7,
    thief: 4,
    merchant: 5,
    taekwon: 5,
    ninja: 5,
    gunslinger: 6,
  };
  let totalSkills = 0;

  for (const [job, expectedSize] of Object.entries(expectedPoolSizes)) {
    const skills = classSkills(soulLinker, job);
    assert.equal(skills.length, expectedSize, `${job} skill pool size`);
    totalSkills += skills.length;
    for (const skill of removedSkills) {
      assert.equal(skills.includes(skill), false, `${job}: ${skill} remains in the first-job pool`);
    }
  }
  assert.equal(totalSkills, 50, "current first-job skill pool size");

  for (const talentId of removedTalents) {
    assert.doesNotMatch(soulLinker, new RegExp(`P\\(\\d+,\\d+,"${talentId}"`), `talent ${talentId} remains`);
  }
  assert.doesNotMatch(soulLinker, /danceReach/, "Sword Dance talent hook remains");
  for (const description of staleBranchDescriptions) {
    assert.equal(soulLinker.includes(description), false, `stale talent description remains: ${description}`);
  }
});

test("Total Siege remains and only echoes Arrow Shower and Arrow Repel", () => {
  assert.match(soulLinker, /P\(\d+,\d+,"siege_rain"/, "Total Siege talent remains");
  assert.match(main, /uM=\["arrow_shower","arrow_repel"\]/, "runtime echo list excludes Arrow Rain");
  assert.match(soulLinker, /skills:\["throw_stone","sand_attack"\]/, "Adrenaline Rush excludes Fan of Knives");
});
