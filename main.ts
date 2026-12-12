import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ Torn open at 2:41 by a man apologizing to his laptop, eaten over a thesis due at nine. I was ready in three minutes; he thanked me out loud — his first honest conversation all week.";

// The gate wants exactly one UTF-8 line in entry.txt; keep output deterministic.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${review}\n`, "utf8");
