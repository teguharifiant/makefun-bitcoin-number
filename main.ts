import { mkdirSync, writeFileSync } from "node:fs";

// One Bitcoin price call for 00:00 UTC on 8 December 2026, plus one
// sentence of reasoning. The entry must be 1-280 UTF-8 characters.
// The call: $44,318 sits just under the broken $45,000 support-turned-
// resistance. The $42,000 low on 4 December is the capitulation floor
// that dip buyers defend, so the bounce runs up from there; continued
// ETF outflows keep it shallow, so price stalls below $45,000.
const ENTRY =
  "Bitcoin at 00:00 UTC 8 December 2026: $44,318. After crashing 28% in a week to the $42,000 low on 4 December, dip buyers and short-covering lift price back toward the broken $45,000 support-turned-resistance, stalling just below it as ETF outflows keep the bounce shallow.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters)`);
