import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const midnightText =
  "I heard you practice \"I'm fine\" fourteen times. I told the other pillow. She's on the couch now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), midnightText, "utf8");
