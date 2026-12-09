import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const soulLinkerPath = "../ro-survivors-frontend-2026-12-02/build/soul_linker-JI7_ZzFw.js";
const soulLinker = readFileSync(new URL(soulLinkerPath, import.meta.url), "utf8");
const talentsHtmlPath = "../ro-survivors-frontend-2026-12-02/talents.html";
const talentsHtml = readFileSync(new URL(talentsHtmlPath, import.meta.url), "utf8");

test("only English and Traditional Chinese are offered as game languages", () => {
  const options = soulLinker.match(/QY=(\[[^\]]+\])/);
  assert.ok(options, "language options are present");
  const ids = [...options[1].matchAll(/\{id:"([^"]+)",name:"[^"]+"\}/g)]
    .map((match) => match[1]);
  assert.deepEqual(ids, ["en", "zh-TW"]);

  const talentPageIds = [...talentsHtml.matchAll(/<button data-l="([^"]+)">/g)]
    .map((match) => match[1]);
  assert.deepEqual(talentPageIds, ["en", "zh-TW"]);
});

test("unsupported browser preferences and saved languages fall back to English", () => {
  assert.match(
    soulLinker,
    /function aD\(t\)\{return t\.startsWith\("zh"\)\?"zh-TW":"en"\}/,
  );
  assert.match(soulLinker, /e\.lang==="zh-TW"\|\|e\.lang==="en"\?e:\{\.\.\.e,lang:"en"\}/);
});
