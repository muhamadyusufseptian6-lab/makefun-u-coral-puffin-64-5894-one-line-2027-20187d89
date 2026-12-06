// One Line, 2027 — u-coral-puffin-64-5894-one-line-2027-20187d89
// Writes the single-sentence 2027 prediction to /output/entry.txt.
// Kit gate: UTF-8 text, 1-200 characters. Deterministic: same bytes every run.
import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Gold passes $5,000 in 2027 as central banks buy it faster than they print dollars, and the metal they spent fifty years calling a relic becomes the only money they trust.";

// Live-price anchor (checked 6 Dec 2026 ~07:22 WIB, CoinGecko): BTC $43,286,
// gold ~$3,750/oz (PAXG $3,750.41 / XAUt $3,747.54). $5,000 gold in 2027 is
// +33% from the live level: bold, not fantasy. Never copy yesterday's figure.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be 1-200 characters, got " + LINE.length);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", LINE, "utf8");
