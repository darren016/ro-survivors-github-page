import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(process.env.RO_TALENTS_BUNDLE ?? new URL(
  "../ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js", import.meta.url,
), "utf8");
const start = "function gm(", end = "function NQ(";
assert.equal(source.split(start).length - 1, 1);
assert.equal(source.split(end).length - 1, 1);
const implementation = source.slice(source.indexOf(start), source.indexOf(end));

// Small catalogs isolate validation from rendering. The browser suite separately
// exercises the complete shipped catalogs and both talent interfaces.
function fixture(job = "knight", branch = 0) {
  const nodes = {}, prefix = `${job}.${branch}.`;
  function add(key, row, maxRank, path, req) {
    return nodes[key] = { id: prefix + key, job, branch, row, maxRank,
      ...(path ? { path } : {}), ...(req ? { req: nodes[req].id } : {}) };
  }
  add("s1", 0, 1);
  add("p0", 0, branch === 0 && ["knight", "crusader"].includes(job) ? 1 : 5);
  add("p1", 1, 5);
  add("p2", 2, 5);
  add("s2", 3, 1);
  add("p3", 4, 5);
  add("p4", 5, 5);
  add("p5", 7, 5);
  add("p6", 8, 5);
  for (const path of ["a", "b"]) {
    for (const [skill, rows] of [[1, [1, 3, 6]], [2, [4, 6, 7]]]) {
      rows.forEach((row, i) => add(`s${skill}${path}${i + 1}`, row, i === 2 ? 2 : 3,
        `skill${skill}.${path}`, i ? `s${skill}${path}${i}` : `s${skill}`));
      add(`s${skill}${path}f`, 9, 1, `skill${skill}.${path}`, `s${skill}${path}3`);
    }
  }
  const catalog = Object.fromEntries(Object.values(nodes).map(node => [node.id, node]));
  const context = {
    Js: catalog, JT: 5, cK: 4, XK: { 1: 50, 2: 50, 3: 70 },
    $n: () => ({ rank: 2 }), Wd: id => ["swordsman", id],
  };
  vm.createContext(context);
  vm.runInContext(implementation, context);
  function allocation(beforeRow, firstPath = "a", secondPath = "a") {
    return Object.fromEntries(Object.values(nodes).filter(node => node.row < beforeRow
      && (!node.path || node.path === `skill1.${firstPath}` || node.path === `skill2.${secondPath}`))
      .map(node => [node.id, node.maxRank]));
  }
  return { job, branch, nodes, context, allocation,
    canAdd: (node, points, spec = branch) => context.KK(node, job, 50, points, spec) };
}
function ultimateFixture() {
  const f = fixture("swordsman", 0);
  const ranks = { swordsman: 1, knight: 2, lord_knight: 3 };
  f.context.$n = job => ({ rank: ranks[job] ?? 1 });
  f.context.Wd = job => ({
    swordsman: ["swordsman"],
    knight: ["swordsman", "knight"],
    lord_knight: ["swordsman", "knight", "lord_knight"],
  }[job] ?? [job]);
  function add(id, job, branch, row, maxRank) {
    const node = {
      id, job, branch, row, col: 0, maxRank,
      ...(row === 0 ? {} : {
        isUltimate: true,
        exclusiveGroup: f.context.ultimateStageGroup(job),
        ultimatePointRequirement: 30,
      }),
    };
    f.nodes[id] = node;
    f.context.Js[id] = node;
    return node;
  }
  return {
    ...f,
    prefix: add("swordsman.0.prefix", "swordsman", 0, 0, 50),
    otherBranchPrefix: add("swordsman.1.prefix", "swordsman", 1, 0, 50),
    first: add("swordsman.0.first_ultimate", "swordsman", 0, 6, 1),
    second: add("swordsman.0.second_ultimate", "swordsman", 0, 6, 1),
    otherBranch: add("swordsman.1.other_ultimate", "swordsman", 1, 6, 1),
    secondJobPrefix: add("knight.0.prefix", "knight", 0, 0, 50),
    secondJob: add("knight.0.ultimate", "knight", 0, 6, 1),
    advancedPrefix: add("lord_knight.0.prefix", "lord_knight", 0, 0, 70),
    advanced: add("lord_knight.0.ultimate", "lord_knight", 0, 6, 1),
  };
}
const jobs = ["knight", "crusader"];
const ordinary = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45];
const mounted = [0, 2, 10, 15, 19, 25, 30, 35, 40, 45];
const plain = value => JSON.parse(JSON.stringify(value));

test("only rows two and five of the two mounted branches have different requirements", () => {
  const { context } = fixture();
  for (const job of ["swordsman", "knight", "crusader", "wizard", "sage", "hunter", "bard",
    "priest", "monk", "assassin", "rogue", "blacksmith", "alchemist", "taekwon",
    "ninja", "gunslinger", "star_gladiator", "soul_linker"]) {
    for (let branch = 0; branch < 3; branch++) {
      assert.deepEqual(Array.from({ length: 10 }, (_, row) => context.talentRowRequirement(job, branch, row)),
        jobs.includes(job) && branch === 0 ? mounted : ordinary, `${job}, branch ${branch}`);
    }
  }
});

test("the second row opens at two points and stays locked at one point", () => {
  for (const job of jobs) {
    const f = fixture(job), points = f.allocation(1);
    assert.equal(Object.values(points).reduce((a, b) => a + b, 0), 2);
    assert(f.canAdd(f.nodes.p1, points));
    assert(f.canAdd(f.nodes.s1a1, points));
    points[f.nodes.p0.id]--;
    assert.equal(f.context.o5(f.nodes.p1, points), false);
    assert.equal(f.canAdd(f.nodes.p1, points), false);
  }
});

test("the fifth row opens at nineteen points for either exclusive first-skill path", () => {
  for (const job of jobs) for (const path of ["a", "b"]) {
    const f = fixture(job), points = f.allocation(4, path);
    assert.equal(Object.values(points).reduce((a, b) => a + b, 0), 19);
    assert(f.canAdd(f.nodes.p3, points));
    assert(f.canAdd(f.nodes.s2a1, points));
    assert(f.canAdd(f.nodes.s2b1, points));
    points[f.nodes[`s1${path}2`].id]--;
    assert.equal(f.context.o5(f.nodes.p3, points), false);
    assert.equal(f.canAdd(f.nodes.p3, points), false);
  }
});

test("points in the same row, later rows or other branches cannot bypass a requirement", () => {
  for (const job of jobs) {
    const f = fixture(job), points = f.allocation(4);
    points[f.nodes.s1a2.id]--;
    points[f.nodes.p3.id] = 2;
    points[f.nodes.p4.id] = 1;
    f.context.Js[`${job}.1.other`] = { id: `${job}.1.other`, job, branch: 1, row: 0, maxRank: 5 };
    points[`${job}.1.other`] = 5;
    assert.equal(f.context.o5(f.nodes.p3, points), false);
    assert.equal(f.canAdd(f.nodes.p3, points), false);
  }
});

test("second-row refunds allow a legal reduction but cannot remove required first-row points", () => {
  for (const job of jobs) {
    const f = fixture(job), points = { ...f.allocation(1), [f.nodes.p1.id]: 2 };
    assert(f.context.jQ(f.nodes.p1, points));
    assert.equal(f.context.jQ(f.nodes.p0, points), false);
    assert.equal(points[f.nodes.p1.id], 2, "checking a refund must not write points");
  }
});

test("fifth-row refunds use nineteen and protect the nineteen points invested above it", () => {
  for (const job of jobs) {
    const f = fixture(job), points = { ...f.allocation(4), [f.nodes.p3.id]: 2 };
    assert(f.context.jQ(f.nodes.p3, points));
    assert.equal(f.context.jQ(f.nodes.s1a2, points), false);
    assert(f.context.HQ(points));
  }
});

test("loading and normalizing legal plans preserves second- and fifth-row investments", () => {
  for (const job of jobs) for (const path of ["a", "b"]) {
    const f = fixture(job);
    for (const points of [{ ...f.allocation(1), [f.nodes.p1.id]: 1 },
      { ...f.allocation(4, path), [f.nodes.p3.id]: 1 }]) {
      const before = structuredClone(points);
      assert(f.context.HQ(points));
      assert.deepEqual(plain(f.context.IQ(Object.entries(points), job, 50, 0)), before);
      assert.deepEqual(points, before, "validation and normalization preserve their input");
    }
  }
});

test("ultimate talents use explicit stage metadata and require thirty earlier points", () => {
  const f = ultimateFixture(), points = { [f.prefix.id]: 29 };
  assert.equal(f.context.ultimateStageGroup("swordsman"), "job-stage-1");
  assert.equal(f.context.ultimateStageGroup("knight"), "job-stage-2");
  assert.equal(f.context.ultimateStageGroup("lord_knight"), "job-stage-2");
  assert.equal(f.context.ultimateLockReason(f.first, points, "swordsman"), null);
  assert.equal(f.context.KK(f.first, "swordsman", 50, points, 0), false);
  points[f.prefix.id]++;
  assert(f.context.KK(f.first, "swordsman", 50, points, 0));
});

test("ultimate exclusivity spans branches but keeps first- and second-job stages independent", () => {
  const f = ultimateFixture();
  const firstStage = { [f.prefix.id]: 30, [f.first.id]: 1 };
  assert.deepEqual(f.context.ultimateLockReason(f.second, firstStage, "swordsman"),
    { code: "ultimate-selected", id: f.first.id, group: "job-stage-1" });
  assert.equal(f.context.KK(f.second, "swordsman", 50, firstStage, 0), false);
  assert.deepEqual(f.context.ultimateLockReason(f.otherBranch,
    { ...firstStage, [f.otherBranchPrefix.id]: 30 }, "swordsman"),
  { code: "ultimate-selected", id: f.first.id, group: "job-stage-1" });
  assert.equal(f.context.HQ({ ...firstStage, [f.second.id]: 1 }), false);

  const secondStage = {
    ...firstStage,
    [f.secondJobPrefix.id]: 30,
  };
  assert.equal(f.context.ultimateLockReason(f.secondJob, secondStage, "knight"), null);
  assert(f.context.KK(f.secondJob, "knight", 50, secondStage, 0));
  secondStage[f.secondJob.id] = 1;
  const advancedStage = { ...secondStage, [f.advancedPrefix.id]: 30 };
  assert.equal(f.context.ultimateLockReason(f.advanced, advancedStage, "lord_knight").id,
    f.secondJob.id);
  assert.equal(f.context.KK(f.advanced, "lord_knight", 70, advancedStage, 0), false);
});

test("refunds and save normalization preserve choices while conflicts remain unresolved", () => {
  const f = ultimateFixture();
  const conflicted = {
    [f.prefix.id]: 30,
    [f.first.id]: 1,
    [f.second.id]: 1,
  };
  assert(f.context.jQ(f.first, conflicted), "a conflicting ultimate can be refunded");
  assert.equal(f.context.jQ(f.prefix, conflicted), false, "refund cannot take the branch below 30");
  assert.equal(f.context.HQ({}), true, "reset leaves a valid empty allocation");

  const loaded = f.context.IQ(Object.entries(conflicted), "swordsman", 50, 0);
  assert.equal(loaded[f.first.id], 1, "loading preserves the first saved choice");
  assert.equal(loaded[f.second.id], 1, "loading does not guess which conflicting choice to discard");
  assert.equal(Object.keys(loaded).includes("ultimateConflicts"), false,
    "conflict state is metadata and is not serialized as a talent");
  assert.deepEqual(loaded.ultimateConflicts, [{
    group: "job-stage-1",
    ids: [f.first.id, f.second.id],
  }]);
  assert.equal(f.context.HQ(loaded), false);
  delete loaded[f.first.id];
  assert.equal(loaded.ultimateConflicts.length, 0, "refund resolves the pending conflict");
  assert.equal(f.context.HQ(loaded), true);
});

test("invalid fifth-row plans are still rejected and normalized without inventing points", () => {
  for (const job of jobs) {
    const f = fixture(job), points = { ...f.allocation(4), [f.nodes.p3.id]: 1 };
    points[f.nodes.s1a2.id]--;
    assert.equal(f.context.HQ(points), false);
    const normalized = f.context.IQ(Object.entries(points), job, 50, 0);
    assert.equal(normalized[f.nodes.p3.id], undefined);
    assert(f.context.HQ(normalized));
  }
});

test("specialization and mutually exclusive paths remain enforced", () => {
  for (const job of jobs) {
    const f = fixture(job), points = f.allocation(4);
    assert(f.context.o5(f.nodes.s1b1, points));
    assert.equal(f.canAdd(f.nodes.s1b1, points), false);
    assert.equal(f.canAdd(f.nodes.p3, points, 1), false);
  }
});

test("both mounted branches can reach their final row within the existing fifty-point budget", () => {
  for (const job of jobs) {
    const f = fixture(job), points = {};
    const nodes = Object.values(f.nodes).filter(node => !node.path || node.path.endsWith(".a"))
      .sort((a, b) => a.row - b.row);
    for (const node of nodes) while (f.canAdd(node, points)) points[node.id] = (points[node.id] ?? 0) + 1;
    assert.equal(Object.values(points).reduce((a, b) => a + b, 0), 50);
    assert(Object.values(f.nodes).some(node => node.row === 9 && points[node.id] === 1));
    assert(f.context.HQ(points));
    assert(nodes.every(node => !f.canAdd(node, points)), "the fifty-point limit still applies");
  }
});

test("legacy Archer Siege allocations move from branch two to branch one", () => {
  const f = fixture("archer", 1);
  f.context.Js["archer.1.field"] = {
    id: "archer.1.field", job: "archer", branch: 1, row: 0, maxRank: 1,
  };
  const normalized = f.context.IQ([
    ["archer.2.field", 1],
    ["archer.1.haste", 1],
  ], "archer", 50, 0);
  assert.deepEqual(plain(normalized), { "archer.1.field": 1 });
});

test("legacy Archer precision nodes move into branch zero while Siege stays in branch one", () => {
  const f = fixture("archer", 0);
  for (const [id, branch] of [
    ["archer.0.haste", 0],
    ["archer.0.flow", 0],
    ["archer.0.improve_concentration", 0],
    ["archer.1.field", 1],
  ]) {
    f.context.Js[id] = { id, job: "archer", branch, row: 0, maxRank: 5 };
  }
  const normalized = f.context.IQ([
    ["archer.1.haste", 2],
    ["archer.2.improve_concentration", 1],
    ["archer.2.field", 3],
  ], "archer", 50, 0);
  assert.deepEqual(plain(normalized), {
    "archer.0.haste": 2,
    "archer.0.improve_concentration": 1,
    "archer.1.field": 3,
  });
});

test("legacy Acolyte branches migrate Holy, Blessing and Guardian nodes explicitly", () => {
  const f = fixture("acolyte", 0);
  for (const [id, branch] of [
    ["acolyte.2.angelus", 2],
    ["acolyte.1.bless_dur", 1],
    ["acolyte.0.demon_bane", 0],
    ["acolyte.1.ruwach_dmg", 1],
    ["acolyte.1.ruwach_count", 1],
    ["acolyte.1.ruwach_cd", 1],
    ["acolyte.1.decagi_area", 1],
    ["acolyte.1.mace_mastery", 1],
  ]) {
    f.context.Js[id] = { id, job: "acolyte", branch, row: 0, maxRank: 5 };
  }
  f.context.Js["acolyte.0.divine_judgement"] = {
    id: "acolyte.0.divine_judgement", job: "acolyte", branch: 0, row: 0, maxRank: 1,
  };
  const normalized = f.context.IQ([
    ["acolyte.0.angelus", 2],
    ["acolyte.0.bless_dur", 1],
    ["acolyte.1.demon_bane", 3],
    ["acolyte.1.decagi_area", 1],
    ["acolyte.1.divine_judgement", 1],
    ["acolyte.2.ruwach_dmg", 2],
    ["acolyte.2.ruwach_count", 1],
    ["acolyte.2.ruwach_cd", 1],
    ["acolyte.2.mace_mastery", 1],
    ["acolyte.2.iron_hand", 2],
  ], "acolyte", 50, 0);
  assert.deepEqual(plain(normalized), {
    "acolyte.0.demon_bane": 3,
    "acolyte.1.bless_dur": 1,
    "acolyte.1.decagi_area": 1,
    "acolyte.1.mace_mastery": 1,
    "acolyte.1.ruwach_dmg": 2,
    "acolyte.1.ruwach_count": 1,
    "acolyte.1.ruwach_cd": 1,
    "acolyte.2.angelus": 2,
    "acolyte.0.divine_judgement": 1,
  });
});

test("Ruwach allocations from the previously deployed Holy tree move to Blessing", () => {
  const f = fixture("acolyte", 0);
  for (const key of ["ruwach_dmg", "ruwach_count", "ruwach_cd"]) {
    f.context.Js[`acolyte.1.${key}`] = {
      id: `acolyte.1.${key}`, job: "acolyte", branch: 1, row: 0, maxRank: 5,
    };
  }
  const normalized = f.context.IQ([
    ["acolyte.0.ruwach_dmg", 2],
    ["acolyte.0.ruwach_count", 1],
    ["acolyte.0.ruwach_cd", 1],
  ], "acolyte", 50, 0);
  assert.deepEqual(plain(normalized), {
    "acolyte.1.ruwach_dmg": 2,
    "acolyte.1.ruwach_count": 1,
    "acolyte.1.ruwach_cd": 1,
  });
});

test("legacy Thief combat and shadow allocations merge into their new branches", () => {
  const f = fixture("thief", 0);
  for (const [id, branch] of [
    ["thief.0.double_attack", 0],
    ["thief.0.venom_splasher", 0],
    ["thief.1.improve_dodge", 1],
    ["thief.1.sand_cd", 1],
  ]) {
    f.context.Js[id] = { id, job: "thief", branch, row: 0, maxRank: 5 };
  }
  const normalized = f.context.IQ([
    ["thief.1.double_attack", 2],
    ["thief.1.sand_cd", 1],
    ["thief.2.improve_dodge", 3],
    ["thief.0.venom_splasher", 1],
    ["thief.2.reject", 2],
  ], "thief", 50, 0);
  assert.deepEqual(plain(normalized), {
    "thief.0.double_attack": 2,
    "thief.0.venom_splasher": 1,
    "thief.1.improve_dodge": 3,
    "thief.1.sand_cd": 1,
  });
});

test("legacy Merchant combat allocations move into Commerce and removed nodes refund", () => {
  const f = fixture("merchant", 0);
  for (const [id, branch] of [
    ["merchant.0.strength", 0],
    ["merchant.0.weapon_research", 0],
    ["merchant.1.pushcart", 1],
  ]) {
    f.context.Js[id] = { id, job: "merchant", branch, row: 0, maxRank: 5 };
  }
  const normalized = f.context.IQ([
    ["merchant.2.strength", 3],
    ["merchant.2.weapon_research", 2],
    ["merchant.1.pushcart", 1],
    ["merchant.2.maximize", 1],
  ], "merchant", 50, 0);
  assert.deepEqual(plain(normalized), {
    "merchant.0.strength": 3,
    "merchant.0.weapon_research": 2,
    "merchant.1.pushcart": 1,
  });
});

test("legacy Swordsman Fury and Defense allocations move to the merged branches", () => {
  const f = fixture("swordsman", 0);
  f.context.Js["swordsman.0.brutality"] = {
    id: "swordsman.0.brutality", job: "swordsman", branch: 0, row: 0, maxRank: 5,
  };
  f.context.Js["swordsman.1.hard_skin"] = {
    id: "swordsman.1.hard_skin", job: "swordsman", branch: 1, row: 0, maxRank: 5,
  };
  const normalized = f.context.IQ([
    ["swordsman.1.brutality", 2],
    ["swordsman.2.hard_skin", 3],
    ["swordsman.1.quicken", 1],
    ["swordsman.2.shield_mastery", 1],
  ], "swordsman", 50, 0);
  assert.deepEqual(plain(normalized), {
    "swordsman.0.brutality": 2,
    "swordsman.1.hard_skin": 3,
  });
});
