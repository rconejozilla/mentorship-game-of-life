#!/usr/bin/env node
// Blocks a commit on a protected branch.
//
// Every change, including each kata, lives on its own branch; `main` only
// changes through pull requests. Exits 1 when HEAD is a protected branch and
// 0 otherwise, including on a detached HEAD.

import { execFileSync } from "node:child_process";

const PROTECTED_BRANCHES = ["main"];

export function isProtectedBranch(branch) {
  return PROTECTED_BRANCHES.includes(branch);
}

function currentBranch() {
  try {
    return execFileSync("git", ["symbolic-ref", "--short", "-q", "HEAD"], {
      encoding: "utf8",
    }).trim();
  } catch {
    return "";
  }
}

function main() {
  const branch = currentBranch();
  if (!isProtectedBranch(branch)) {
    return 0;
  }
  console.error(`Commit blocked: commits on "${branch}" are not allowed.`);
  console.error(
    "Create a branch first, for example: git switch -c <type>/<description>",
  );
  return 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main());
}
