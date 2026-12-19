// Cold Brew Concentrate Formula — 167 of 180 characters.
// Brief-type recipe: exact grams, ratio, steep, dilution, anti-bitterness secret.
// 1:7.1 concentrate, diluted 1:2 — repeatable to the gram.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "86g coarse sea-salt grind + 612g water at 20°C (1:7.1). Stir, steep 14h covered. Strain, never squeeze filter. Dilute 1:2 over ice. Secret: 0.4g salt kills bitterness.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
