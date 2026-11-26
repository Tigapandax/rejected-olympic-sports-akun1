// Rejected Olympic Sports — one-line entry.
// The program reads the line from one-line.txt, checks it against the
// competition gate (1-200 characters, single line), and writes it to
// /output/entry.txt for the sealed scorer.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 200;

function loadLine(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const text = readFileSync(join(here, "one-line.txt"), "utf8");
  return text.replace(/\r\n/g, "\n").replace(/\n$/, "");
}

function gate(line: string): string | null {
  const chars = [...line].length;
  if (chars < 1) return "empty entry";
  if (chars > LIMIT) return `entry is ${chars} characters, over the ${LIMIT} limit`;
  if (line.trim() !== line) return "entry has leading or trailing whitespace";
  if (line.includes("\n")) return "entry must be a single line";
  if (!/\s/.test(line)) return "entry needs more than one word to be a sport";
  if (!/[.!?]["']?$/.test(line)) return "entry must end with terminal punctuation";
  if (/[\u0000-\u001F\u007F]/.test(line)) return "entry contains a control character";
  return null;
}

const line = loadLine();
const problem = gate(line);
if (problem) {
  console.error(`rejected: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
console.log(`wrote ${[...line].length}/${LIMIT} characters to entry.txt`);
