// TDD-lite tests for the One Line, 2027 entry (kit gate: entry.txt UTF-8, 1-200 chars).
// Run: node test-entry.mjs  (runs main.ts twice into temp dirs and checks the gate)
import { execFileSync } from "node:child_process";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
let failures = 0;
function check(name, ok, extra = "") {
  console.log((ok ? "PASS" : "FAIL") + " " + name + (extra ? " — " + extra : ""));
  if (!ok) failures++;
}

function runOnce() {
  const out = mkdtempSync(join(tmpdir(), "coral2027-"));
  execFileSync("node", [join(dir, "main.ts")], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: out }, stdio: "pipe" });
  const text = readFileSync(join(out, "entry.txt"), "utf8");
  rmSync(out, { recursive: true, force: true });
  return text;
}

let a, b;
try { a = runOnce(); } catch (e) { check("main.ts exits 0 (run 1)", false, String(e.message)); }
try { b = runOnce(); } catch (e) { check("main.ts exits 0 (run 2)", false, String(e.message)); }
if (a !== undefined && b !== undefined) {
  check("determinism: two runs byte-identical", a === b);
  check("gate: 1-200 characters", a.length >= 1 && a.length <= 200, a.length + " chars");
  check("gate: not only whitespace", a.trim().length > 0);
  check("one sentence (single period at end, no extra sentence breaks)", (a.match(/\.\s+[A-Z]/g) || []).length === 0);
  check("mentions 2027", a.includes("2027"));
  check("no trailing newline", !a.endsWith("\n"));
}
const src = readFileSync(join(dir, "main.ts"), "utf8");
check("stdlib-only (no imports outside node:)", ![...src.matchAll(/^import .* from ["']([^"']+)["']/gm)].some((m) => !m[1].startsWith("node:")));

console.log(failures === 0 ? "ALL TESTS GREEN" : failures + " TEST(S) FAILED");
process.exit(failures === 0 ? 0 : 1);
