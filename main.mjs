// Log secret redactor, rewritten line by line for this entry.
// Three ordered replacements; every other character passes through.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Step one masks API tokens that carry a known prefix.
const tokenShape = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
// Step two masks ordinary email addresses.
const mailboxShape = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
// Step three masks sixteen digit card sequences, grouped or plain.
const cardShape = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

export function redact(text) {
  const source = String(text ?? "");
  const afterTokens = source.replace(tokenShape, "[KEY]");
  const afterMail = afterTokens.replace(mailboxShape, "[EMAIL]");
  const afterCards = afterMail.replace(cardShape, "[CARD]");
  return afterCards;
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
