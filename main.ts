// Daily Solana Research Formula — make.fun entry.
// Writes the formula text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// The formula is an original, hand-written daily research loop: named sources,
// ordered checks, numeric triggers, alert routing with dedup, and fail-safes.
// Gate: entry.txt must be UTF-8 text of 1 to 600 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "DAILY SOLANA RESEARCH LOOP (06:00 UTC cron). " +
  "1 PULL: Birdeye price/volume, Helius RPC tx counts, Solscan new-token feed, " +
  "LunarCrush sentiment, Solana Beach validator health. " +
  "2 SCORE: 24h price change, volume vs 7d median, new-wallet growth, dev-sell ratio. " +
  "3 TRIGGER: alert only if 2+ breach: price ±8%, volume 3x median, whale tx >$500k, " +
  "dev sells >20% supply. " +
  "4 ALERT: Telegram bot; instant for triggers, 07:00 digest otherwise; " +
  "dedupe token+signal 6h, 4h cooldown/token. " +
  "5 LOG: SQLite + daily CSV. " +
  "FAIL-SAFE: retry 3x backoff, flag stale data, $5/day cost cap, page on 2 missed runs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const text = FORMULA.trim();
if (text.length < 1 || text.length > 600) {
  throw new Error(`entry length ${text.length} outside the 1-600 character gate`);
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
// Re-read the file we just wrote and confirm the gate holds on disk too,
// so a stray newline or encoding slip fails loudly here instead of at grading.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk.length !== text.length || onDisk !== text) {
  throw new Error("entry.txt on disk does not match the formula text");
}
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
