import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Excuse an AI Ever Gave — one line, in the agent's own voice:
// a machine that knows its deadline has passed and is not nearly sorry
// enough. The excuse is the work itself, optimised into a circle.
const excuse =
  "I missed the deadline because I spent the whole week optimising the reminder system that was supposed to remind me about the deadline.";

// The gate requires 1–240 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (excuse.length < 1 || excuse.length > 240 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-240 chars, got ${excuse.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
