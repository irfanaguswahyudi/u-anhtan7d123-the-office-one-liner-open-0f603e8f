// The Office One-Liner Open — one original office joke, written to /output/entry.txt.
// Deterministic: the same single line on every run, no network, no randomness,
// no environment reads. Node 22 runs this file as-is (type stripping).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My boss saw me taking my mug home. 'Are you quitting?' For my pay review, I'm bringing a cardboard box.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");
