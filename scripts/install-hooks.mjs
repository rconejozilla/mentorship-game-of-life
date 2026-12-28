#!/usr/bin/env node
// Points git at the hooks committed in .githooks/. Runs on `pnpm install`
// through the `prepare` script, and does nothing outside a git checkout.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";

if (existsSync(".git")) {
  try {
    execFileSync("git", ["config", "core.hooksPath", ".githooks"]);
  } catch {
    console.warn(
      "Could not set core.hooksPath; run: git config core.hooksPath .githooks",
    );
  }
}
