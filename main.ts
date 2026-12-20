// One upgrade, no extra shopping: brown butter for the nutty
// hazelnut smell, the seasoning packet sizzled in it, and the
// noodles tossed until they glisten like pasta.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Brown butter until it smells like hazelnuts, sizzle in the seasoning, then toss the noodles until they glisten like pasta.";

const chars = [...line].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry is ${chars} chars, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
