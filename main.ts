// Last Slice, One Line: the final slice speaks — setup and punch in one breath.
import { writeFileSync, mkdirSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const entry = "They ate my brothers at midnight and left me the grease stain, the cold box, and a Post-it saying 'save for later' — later never came.";
writeFileSync(`${outDir}/entry.txt`, entry);
