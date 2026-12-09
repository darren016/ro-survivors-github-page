import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL(
  "../ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js", import.meta.url,
), "utf8");
const start = source.indexOf('cr("swordsman",[');
const end = source.indexOf('cr("mage"', start);
assert.ok(start >= 0 && end > start, "Swordsman talent registration is present");
const registration = source.slice(start, end);

test("Swordsman has the specified Swordsmanship and Defense layouts", () => {
  const branches = [...registration.matchAll(
    /\{name:"([^"]+)",icon:"[^"]+",desc:"[^"]+",talents:\[/g,
  )];
  assert.deepEqual(branches.map((match) => match[1]), [
    "Dominio de la espada",
    "Defensa",
  ]);
  const layouts = branches.map((branch, index) => {
    const body = registration.slice(branch.index, branches[index + 1]?.index ?? registration.length);
    return [...body.matchAll(/P\((\d+),(\d+),"([^"]+)"/g)]
      .map((match) => [Number(match[1]), Number(match[2]), match[3]]);
  });
  assert.deepEqual(layouts, [
    [
      [0, 0, "tempered"], [0, 1, "bash_dmg"], [0, 2, "brutality"], [0, 3, "relentless"],
      [1, 0, "deep_cut"], [1, 1, "charge"], [1, 2, "double_slash"],
      [2, 0, "sword_mastery"], [2, 1, "fatal_blow"], [2, 2, "two_hand"], [2, 3, "magnum_dmg"],
      [3, 0, "frenzy"], [3, 1, "auto_berserk"], [3, 2, "giant_slayer"], [3, 3, "magnum_cd"],
      [4, 0, "weapon_mastery"], [4, 1, "coup"], [4, 2, "warrior_reach"], [4, 3, "magnum_mark"],
      [5, 0, "lethal"], [5, 1, "bloodthirst"], [5, 2, "magnum_inferno"],
      [6, 1, "bowling_bash"],
    ],
    [
      [0, 0, "hard_skin"], [0, 1, "stance"], [0, 3, "endure_cd"],
      [1, 0, "recovery"], [1, 2, "provoke_area"], [1, 3, "endure_heal"],
      [2, 0, "moving_recovery"], [2, 1, "guard_up"], [2, 2, "taunt"],
      [4, 2, "presence"], [5, 0, "immovable"], [5, 1, "wall"], [6, 1, "last_breath"],
    ],
  ]);
  for (const removed of [
    "quicken", "adrenaline", "roar", "steel_fury", "berserk",
    "shield_mastery", "faith", "parry",
  ]) {
    assert.doesNotMatch(registration, new RegExp(`"${removed}"`));
  }
});

test("Bash Mastery uses Bash art and Endure Mastery does not grant revival", () => {
  assert.match(registration, /P\(3,1,"auto_berserk",\{\.\.\.se\("Auto Berserk","sm_autoberserk",yi\(\.08\)\),maxRank:1/);
  assert.match(registration, /Vn\("Maestría en Bash","bash"/);
  assert.match(registration, /Vn\("Maestría en Bash","bash",\{reach:\.3,cone:vK\}\).*?"sm_bash"\),"coup"/);
  assert.doesNotMatch(registration, /kn_bowlingbash/);
  assert.match(registration, /name:"Maestría en Endure",icon:"sm_endure",maxRank:1,stat:t=>t\.ext\.endureMastery=1/);
  assert.doesNotMatch(registration, /ext\.lastBreath/);
  assert.doesNotMatch(source, /ie\(t,"lastBreath"\)/);
});

test("Endure Mastery adds its activation reduction and caps hit stacks at three", () => {
  assert.match(source, /e\.stats\.endureReduction\+\(mastery>0 \? \.1 : 0\)/);
  const hookStart = source.indexOf(
    'ha.hurt.push((t,e)=>{if(e<=0||!ie(t,"endureMastery"))return e;',
  );
  const hookEnd = source.indexOf("});", hookStart) + 3;
  assert.ok(hookStart >= 0 && hookEnd > hookStart, "Endure Mastery damage hook is present");
  const context = {
    MT: 0.75,
    ha: { hurt: [] },
    ie: (game) => Number(game.mastery),
  };
  vm.createContext(context);
  vm.runInContext(source.slice(hookStart, hookEnd), context);
  const hook = context.ha.hurt[0];
  const reduction = { value: 0.3, until: 10, skill: "endure", stacks: 0 };
  const game = { mastery: true, time: 1, buffs: new Map([["reduction", reduction]]) };
  for (let hit = 0; hit < 3; hit++) hook(game, 100);
  hook(game, 100);
  assert.equal(reduction.stacks, 3);
  assert.ok(Math.abs(reduction.value - 0.45) < 1e-10);

  const otherBuff = { value: 0.3, until: 10, skill: "provoke", stacks: 0 };
  game.buffs.set("reduction", otherBuff);
  hook(game, 100);
  assert.equal(otherBuff.stacks, 0);
  assert.equal(otherBuff.value, 0.3);
});
