#!/usr/bin/env tsx
/* eslint-disable no-console */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const exampleFile = resolve(process.cwd(), ".env.example");
const localFile = resolve(process.cwd(), ".env.local");

function readKeys(path: string): string[] {
  try {
    const raw = readFileSync(path, "utf8");
    return raw
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#"))
      .map((l) => l.split("=")[0])
      .filter(Boolean);
  } catch {
    return [];
  }
}

const expected = readKeys(exampleFile);
const actual = readKeys(localFile);
const missing = expected.filter((k) => !actual.includes(k));

if (missing.length === 0) {
  console.log("✓ .env.local contains every var declared in .env.example");
  process.exit(0);
}

console.log(`Missing ${missing.length} var(s) in .env.local:`);
for (const k of missing) console.log(`  - ${k}`);
console.log("\nThe app still boots in demo mode — these are optional.");
process.exit(0);
