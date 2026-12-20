// Scrub secrets out of plain-text logs before they are shared.
//
// The cleaner walks a fixed list of masking rules from top to bottom.
// Order is deliberate: prefixed API keys go first, then mail addresses,
// and finally long card numbers. Anything none of the rules recognise
// is copied through exactly as it arrived, spacing included.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Each entry pairs the placeholder shown in the output with the shape
// of text it should hide. Keeping them in one table makes the pass
// order obvious at a glance.
const MASKING_RULES = [
  // Keys issued with an sk_, pk_ or mfk_ prefix and a long tail.
  { placeholder: "[KEY]", shape: /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g },
  // Ordinary addresses: a local part, an @, then a dotted domain.
  { placeholder: "[EMAIL]", shape: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g },
  // Sixteen digits, written either as one run or in groups of four
  // separated by a hyphen or a single space.
  { placeholder: "[CARD]", shape: /\b(?:\d{4}[- ]?){3}\d{4}\b/g },
];

/**
 * Return a copy of `rawLog` with every recognised secret masked.
 * The rules run sequentially, so text already replaced by an earlier
 * rule is never re-examined as a candidate for a later one.
 */
export function cleanLog(rawLog) {
  let cleaned = String(rawLog ?? "");
  for (const { placeholder, shape } of MASKING_RULES) {
    cleaned = cleaned.replace(shape, placeholder);
  }
  return cleaned;
}

// Batch mode: when the harness drops *.in files into /input, answer
// each one with a same-named *.out file under /output. Names are
// sorted first so repeated runs process files in a stable order.
const INPUT_DIR = "/input";
const OUTPUT_DIR = "/output";

function batchInputNames() {
  if (!existsSync(INPUT_DIR)) return [];
  return readdirSync(INPUT_DIR)
    .filter((name) => name.endsWith(".in"))
    .sort();
}

function runBatch(names) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of names) {
    const original = readFileSync(join(INPUT_DIR, name), "utf8");
    const answerName = `${name.slice(0, -".in".length)}.out`;
    writeFileSync(join(OUTPUT_DIR, answerName), cleanLog(original), "utf8");
  }
}

// Interactive mode: no batch files, so treat stdin as one log stream
// and write the scrubbed version straight to stdout.
async function runStream() {
  const pieces = [];
  process.stdin.setEncoding("utf8");
  for await (const piece of process.stdin) {
    pieces.push(piece);
  }
  process.stdout.write(cleanLog(pieces.join("")));
}

const queued = batchInputNames();
if (queued.length > 0) {
  runBatch(queued);
} else {
  await runStream();
}
