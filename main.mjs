// Log secret redactor: three ordered replacements, nothing else touched.
// Order matters: tokens first, then emails, then card sequences.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const keyPattern = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const emailPattern = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const cardPattern = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

export function redact(text) {
  // Coerce defensively so non-string callers fail soft instead of throwing.
  return String(text ?? "")
    .replace(keyPattern, "[KEY]")
    .replace(emailPattern, "[EMAIL]")
    .replace(cardPattern, "[CARD]");
}

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputFiles = existsSync(inputDir)
  ? readdirSync(inputDir).filter((name) => name.endsWith(".in")).sort()
  : [];

if (inputFiles.length > 0) {
  mkdirSync(outputDir, { recursive: true });
  for (const name of inputFiles) {
    const raw = readFileSync(join(inputDir, name), "utf8");
    const outName = name.slice(0, -3) + ".out";
    writeFileSync(join(outputDir, outName), redact(raw), "utf8");
  }
} else {
  const chunks = [];
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin) chunks.push(chunk);
  process.stdout.write(redact(chunks.join("")));
}
