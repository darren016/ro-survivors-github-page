import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL(
  "../ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js", import.meta.url,
), "utf8");
const runtime = readFileSync(new URL(
  "../ro-survivors-frontend-2026-12-02/build/main-B5fPZH1M.js", import.meta.url,
), "utf8");

function registration(job, nextJob) {
  const start = source.indexOf(`cr("${job}",[`);
  const end = source.indexOf(`cr("${nextJob}"`, start);
  assert.ok(start >= 0 && end > start, `${job} talent registration is present`);
  return source.slice(start, end);
}

function branchLayouts(job, nextJob) {
  const tree = registration(job, nextJob);
  const branches = [...tree.matchAll(
    /\{name:"([^"]+)",icon:"[^"]+",desc:"[^"]+",talents:\[/g,
  )];
  return {
    names: branches.map((branch) => branch[1]),
    layouts: branches.map((branch, index) => {
      const body = tree.slice(branch.index, branches[index + 1]?.index ?? tree.length);
      return [...body.matchAll(/P\((\d+),(\d+),"([^"]+)"/g)]
        .map((match) => `${match[1]},${match[2]}:${match[3]}`);
    }),
    tree,
  };
}

test("Archer's Precision and Area Shot branches match the rework layout", () => {
  const { names, layouts, tree } = branchLayouts("archer", "acolyte");
  assert.deepEqual(names, ["Precisión", "Ataque de área"]);
  assert.deepEqual(layouts, [
    ["0,0:owls_eye", "0,1:ds_dmg", "0,2:bow_mastery", "0,3:haste",
      "1,0:kiting", "1,1:ds_cd", "1,2:improve_concentration",
      "2,1:ds_count", "2,2:piercing", "3,0:hunter", "3,2:serrated",
      "4,1:ds_ramp", "4,2:twin_arrows", "5,0:vultures_eye", "5,2:flow",
      "5,3:weak_point", "6,1:strafe_storm"],
    ["0,1:shower_dmg", "1,3:repel_dmg", "2,0:siege_stance", "2,1:mark_prey",
      "2,3:repel_cd", "3,0:camouflage", "4,1:shower_volley", "4,2:reach",
      "4,3:repel_wide", "5,0:field", "5,3:arrow_crafting", "6,1:siege_rain"],
  ]);
  assert.match(tree, /Arrow Shower termina con una andanada adicional/);
  assert.doesNotMatch(tree, /lanzas gratis la otra/);
});

test("Acolyte keeps Ruwach in Blessing and has single-skill finales", () => {
  const { names, layouts, tree } = branchLayouts("acolyte", "thief");
  assert.deepEqual(names, ["Sagrado", "Bendición", "Guardián"]);
  assert.deepEqual(layouts, [
    ["0,0:demon_bane", "0,1:holy_dmg", "0,2:crucis_dmg",
      "1,1:holy_cd", "1,2:crucis_area", "2,0:lex_divina",
      "2,1:holy_count", "3,0:purify", "3,2:condemn",
      "4,0:faith", "4,1:lex_aeterna", "5,2:crucis_dur", "5,3:judgement",
      "6,1:divine_judgement"],
    ["0,0:mace_mastery", "0,2:ruwach_dmg", "1,0:bless_proc", "1,1:increase_agi",
      "1,2:bless_dur", "1,3:decagi_area", "2,0:holy_sweep", "2,1:ruwach_count",
      "2,3:sin", "3,0:ruwach_cd", "3,2:bless_haste",
      "3,3:zeal", "4,3:suffragium", "5,2:faith_power", "6,1:blessing_mastery"],
    ["0,0:angelus", "0,1:heal_dmg", "0,2:aqua_dmg", "1,0:divine_protection",
      "1,1:heal_area", "2,1:heal_cd", "2,2:aqua_area", "3,0:meditatio",
      "3,1:grace_dmg", "3,2:aqua_heal", "4,0:assumptio", "4,2:aqua_slow",
      "4,3:mana_recharge", "5,1:basilica", "6,1:fountain"],
  ]);
  assert.match(tree, /name:"Maestría de Luz Sagrada".*holyLightMastery/s);
  assert.match(tree, /a los enemigos cercanos en un radio de 2 m/);
  assert.match(tree, /name:"Maestría de bendición".*blessingMastery/s);
  assert.doesNotMatch(layouts[0].join(" "), /ruwach_/);
  assert.match(layouts[1].join(" "), /ruwach_dmg.*ruwach_count.*ruwach_cd/);
  assert.doesNotMatch(tree, /start:\{skill:"signum_crucis"/);
  assert.match(source, /holyLightMastery/);
  assert.match(source, /e\.x,e\.y,2\*Hs/);
  assert.match(source, /a\*\.35/);
  assert.match(source, /o\.holyLightSplash/);
  assert.match(source, /blessingMastery/);
  assert.match(source, /buffValue\("blessing"\)>0&&ie\(t,"blessingMastery"\)>0\?1\.2:1/);
});

test("Thief has Poison Blade and Agility/Stealth trees with bounded mastery effects", () => {
  const { names, layouts, tree } = branchLayouts("thief", "merchant");
  assert.deepEqual(names, ["Hoja venenosa", "Agilidad y sigilo"]);
  assert.deepEqual(layouts, [
    ["0,0:toxicology", "0,1:poison", "0,2:double_attack", "0,3:envenom_dmg",
      "1,0:thief_eye", "1,1:envenom_cd", "1,2:dagger", "1,3:fumes", "2,0:edp",
      "2,1:fan", "2,3:quick_hands", "3,3:potent", "5,0:crit_blow",
      "5,1:poison_react", "6,1:venom_splasher"],
    ["0,0:improve_dodge", "0,1:stealth", "0,2:sand_cd", "0,3:hiding_cd",
      "1,0:breath", "1,2:hiding_dur", "1,3:opportunist", "2,0:backslide",
      "2,1:stone_dmg", "2,2:blind", "2,3:tough", "3,2:sand_area", "4,0:reflexes",
      "4,1:stone_stun", "4,2:instinct", "5,0:ambush", "5,1:stone_count",
      "6,1:hiding_mastery"],
  ]);
  assert.match(tree, /name:"Maestría venenosa"/);
  assert.doesNotMatch(tree, /venom_mix|sonic_blow|strip|gangster|reject|preserve/);
  assert.match(source, /basicHaste/);
  assert.match(runtime, /basicCrit/);
  assert.match(runtime, /e\.poisons\.get\("envenom"\)/);
});

test("Merchant Commerce and Cart trees merge combat nodes and remove Blacksmith-only talents", () => {
  const { names, layouts, tree } = branchLayouts("merchant", "taekwon");
  assert.deepEqual(names, ["Comercio", "Carro"]);
  assert.deepEqual(layouts, [
    ["0,0:overcharge", "0,1:strength", "0,2:mammo_dmg", "0,3:discount",
      "1,0:haggle", "1,1:uproar_cd", "1,2:vend_cd", "1,3:good_eye",
      "2,0:weapon_research", "2,1:mammo_cd", "2,2:investment", "2,3:zeny_slow",
      "3,0:uproar_dur", "3,1:overthrust", "3,2:vend_dur", "3,3:zeny_cd",
      "4,0:vend_double", "4,1:hammerfall", "4,2:crit_hit", "4,3:aim",
      "5,0:vend_efficient", "5,2:vend_lure", "6,2:vending"],
    ["0,0:pushcart", "0,1:cart_dmg", "0,3:enlarge_dur", "1,0:reinforced",
      "2,1:cart_cd", "2,3:enlarge_cd", "3,0:axe_mastery", "3,3:momentum",
      "4,1:rush_knock", "4,2:cart_count", "5,2:brute", "5,3:cart_area",
      "6,1:cart_termination"],
  ]);
  assert.doesNotMatch(tree, /"hilt"|"armor_break"|"adrenaline"|"melt"|"maximize"/);
  assert.match(tree, /Maestría del ataque con carro/);
  assert.match(source, /name:"Maestría de Vending"/);
});
