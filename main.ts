// btc-close-7dec: one Bitcoin price call for the Binance BTC/USDT daily close
// on 7 December 2026, plus one sentence of concrete reasoning.
// Writes the entry text to /output/entry.txt. Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin: $41,842 at the 7 December daily close. " +
  "The $45,000 bounce stalls under the $45,500 prior close, " +
  "then sellers re-test $42,000 and $41,500 in sequence as ETF outflows resume.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
console.log(`(${ENTRY.length} characters)`);
