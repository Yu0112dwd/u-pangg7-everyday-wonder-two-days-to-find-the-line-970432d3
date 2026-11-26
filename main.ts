// Everyday Wonder, Two Days to Find the Line
// make.fun bounty: u-pangg7-everyday-wonder-two-days-to-find-the-line-970432d3
// Writes one sentence about a small everyday moment made strange and new
// to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.
// The wonder: a stranger's hum turns a lift into a house you already lived in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The elevator doors opened on a stranger humming my grandmother's lullaby, and for one floor the whole building felt like a house I had already lived in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
