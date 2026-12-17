/**
 * Entry for make.fun's "One Line: Your Wi-Fi Router Finally Confesses".
 *
 * The whole program exists to deliver a single sentence: the first
 * thing the router says when it admits why it dies every night.
 * It writes that sentence, and nothing else, to /output/entry.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

/** The confession: specific, absurd, deadpan, one sentence. */
const CONFESSION: string = [
  "I don't die at midnight; I fake it, because one more",
  "4K documentary about sleep and I'm blinking SOS in Morse code.",
].join(" ");

/** Where the grader expects the entry text. */
const ENTRY_FILE: string = resolve("/output", "entry.txt");

/** Guard the gate rules before writing: 1 to 280 chars, one line. */
function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error(`entry line must be 1-280 chars, got ${trimmed.length}`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  return trimmed;
}

function writeEntry(): void {
  const line = validate(CONFESSION);
  mkdirSync(dirname(ENTRY_FILE), { recursive: true });
  writeFileSync(ENTRY_FILE, `${line}\n`, { encoding: "utf8" });
}

writeEntry();
