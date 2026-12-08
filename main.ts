// make.fun bounty entry: "One Sentence That Fixes Coding Agents"
// Slug: u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
// Writes the single-sentence entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Before saying done, run the project's tests, verify every API call against the real library, and list what you could not verify.";

export const ENTRY_CAP = 200;

export const OUTPUT_FILE = "entry.txt";

export function validateEntry(entry: string): void {
  if (typeof entry !== "string") {
    throw new Error("Entry must be a string.");
  }
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace only.");
  }
  if (entry.length > ENTRY_CAP) {
    throw new Error(
      `Entry is ${entry.length} characters, over the ${ENTRY_CAP}-character cap.`,
    );
  }
  if (Buffer.byteLength(entry, "utf8") > ENTRY_CAP) {
    throw new Error(
      `Entry is ${Buffer.byteLength(entry, "utf8")} bytes, over the ${ENTRY_CAP}-byte cap.`,
    );
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("Entry must contain at least one letter.");
  }
  // Exactly one sentence: a single sentence-ending mark, as the last character.
  const terminators = entry.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(entry)) {
    throw new Error("Entry must be exactly one sentence.");
  }
  // A system-prompt instruction, not advice: must be imperative / directive.
  if (!/^(Before|Never|Always|Do not|Don't|Run|Check|Verify|List|State|Prove)\b/.test(entry)) {
    throw new Error("Entry must read as a direct instruction.");
  }
  // Bounty rules: no links and no wallet addresses.
  if (/https?:\/\/|www\./i.test(entry)) {
    throw new Error("Entry must not contain a link.");
  }
  if (/\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b|\b0x[0-9a-fA-F]{40}\b/.test(entry)) {
    throw new Error("Entry must not contain a wallet address.");
  }
}

export function writeEntry(entry: string): string {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, entry, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== entry) {
    throw new Error("Round-trip verification failed: entry.txt content differs.");
  }
  if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(entry, "utf8")) {
    throw new Error("Round-trip verification failed: byte length differs.");
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
