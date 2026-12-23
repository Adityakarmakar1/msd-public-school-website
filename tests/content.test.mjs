import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), "utf8");

function walk(dir, out = []) {
  for (const name of readdirSync(join(root, dir))) {
    const rel = join(dir, name);
    if (statSync(join(root, rel)).isDirectory()) walk(rel, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(rel);
  }
  return out;
}
const source = [...walk("app"), ...walk("components"), ...walk("lib")]
  .map(read).join("\n");

test("no placeholder or dead links", () => {
  assert.ok(!source.includes('href="#"'), 'found href="#"');
  assert.ok(!source.includes("href={'#'}"));
});

test("no unsupported claims or demo content", () => {
  for (const banned of ["RESULT RATE 100%", "100% board", "Hannah Turner", "XYZ Doohickey",
    "New Jersey Association", "lorem ipsum", "Lorem ipsum"]) {
    assert.ok(!source.includes(banned), `banned content present: ${banned}`);
  }
});

test("verified school facts present", () => {
  for (const fact of ["2134233", "80187", "Minakshi Dhiman", "8439359002",
    "Vision & Mission", "M.S.D.P.S. Advantage", "General Rules", "Request to Parents"]) {
    assert.ok(source.includes(fact), `missing fact: ${fact}`);
  }
});

test("teacher table has 53 rows", () => {
  const teachers = read("lib/teachers.ts");
  const rows = teachers.match(/^ \[$/gm) || [];
  assert.equal(rows.length, 53);
});

test("route ledger covers every inventoried URL", () => {
  const ledger = read("content/route-ledger.csv").trim().split("\n");
  assert.ok(ledger.length >= 56, `ledger rows: ${ledger.length - 1}`);
  for (const p of ["/about/", "/tc/", "/mandatory-public-disclosure/", "/wp-admin", "/sample-page/"]) {
    assert.ok(ledger.some((l) => l.startsWith(p + ",")), `missing ledger row ${p}`);
  }
});

test("empty pages are honest, not fabricated", () => {
  const content = read("lib/content.ts");
  for (const p of ["math-lab", "music-room", "sports-activities", "curriculum", "exam-schedule", "staff"]) {
    assert.ok(content.includes(`emptyPage("${p}"`), `${p} should be an honest empty page`);
  }
});
