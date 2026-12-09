#!/usr/bin/env node
// Validates a commit message against this project's commit-conventions skill:
// Conventional Commits format, a single-line subject unless documenting a
// breaking change, and no AI-authorship trailer.
//
// Usage: check-commit-message.mjs <path-to-commit-msg-file>

import { readFileSync } from "node:fs";

const ALLOWED_TYPES = [
  "feat",
  "fix",
  "docs",
  "test",
  "refactor",
  "build",
  "ci",
  "chore",
  "agent",
];

const SUBJECT_PATTERN = new RegExp(
  `^(${ALLOWED_TYPES.join("|")})(\\([^)]+\\))?!?: .+$`,
);

// GitHub's Copilot trailer, the only AI-authorship trailer in current use in
// this repository; mechanical detection cannot cover every possible AI tool,
// so this pattern is the known, named case rather than a general heuristic.
const AI_TRAILER_PATTERN = /^co-authored-by:.*copilot/i;

function stripCommentLines(message) {
  return message
    .split("\n")
    .filter((line) => !line.startsWith("#"))
    .join("\n");
}

export function validate(rawMessage) {
  const message = stripCommentLines(rawMessage).replace(/\s+$/, "");
  const lines = message.split("\n");
  const subject = lines[0] ?? "";
  const errors = [];

  if (subject.trim() === "") {
    errors.push("Commit message is empty.");
    return errors;
  }

  if (!SUBJECT_PATTERN.test(subject)) {
    errors.push(
      `Subject must follow Conventional Commits format "<type>(<scope>): <description>" ` +
        `with type one of: ${ALLOWED_TYPES.join(", ")}. Got: "${subject}"`,
    );
  }

  const bodyLines = lines.slice(1).filter((line) => line.trim() !== "");
  const hasBreakingChangeFooter = message.includes("BREAKING CHANGE:");
  if (bodyLines.length > 0 && !hasBreakingChangeFooter) {
    errors.push(
      "Commit message must be a single line (no body) unless it documents a " +
        "breaking change with a BREAKING CHANGE: footer.",
    );
  }

  for (const line of lines) {
    if (AI_TRAILER_PATTERN.test(line.trim())) {
      errors.push(`AI-authorship trailer is not allowed: "${line.trim()}"`);
    }
  }

  return errors;
}

function main() {
  const [, , commitMsgFile] = process.argv;
  if (!commitMsgFile) {
    console.error("Usage: check-commit-message.mjs <path-to-commit-msg-file>");
    process.exit(2);
  }

  const rawMessage = readFileSync(commitMsgFile, "utf8");
  const errors = validate(rawMessage);

  if (errors.length === 0) {
    process.exit(0);
  }

  console.error("Commit blocked: commit message violates commit-conventions:");
  for (const error of errors) {
    console.error(`  - ${error}`);
  }
  process.exit(1);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
