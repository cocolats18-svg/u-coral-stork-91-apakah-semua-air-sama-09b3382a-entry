import * as fs from "node:fs";
import * as path from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "Tidak — air hujan jatuh gratis, air mineral dijual per liter, air mata dibayar pakai gaji: semua H₂O, beda nasib.";

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line, "utf8");
