import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sourcePath = "../ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js";
const source = readFileSync(new URL(sourcePath, import.meta.url), "utf8");

test("Archer retains only its precision and siege talent branches", () => {
  const start = source.indexOf('cr("archer",[');
  const end = source.indexOf('cr("acolyte"', start);
  assert.ok(start >= 0 && end > start, "Archer talent registration is present");

  const registration = source.slice(start, end);
  const branches = [...registration.matchAll(/\{name:"([^"]+)",icon:"[^"]+",desc:"[^"]+",talents:\[/g)]
    .map((match) => match[1]);
  assert.deepEqual(branches, ["Precisión", "Ataque de área"]);
  assert.doesNotMatch(registration, /name:"Arcano"/);
});

test("talent-page copy no longer assumes every class has three branches", () => {
  assert.match(source, /The points required for each row are shown beside that row\./);
  assert.match(source, /50 talent points \(one per Job Lv\), spread however you like across its branches\./);
  assert.doesNotMatch(source, /Each class has 3 branches/);
  assert.doesNotMatch(source, /每個職業有 3 個分支/);
});
