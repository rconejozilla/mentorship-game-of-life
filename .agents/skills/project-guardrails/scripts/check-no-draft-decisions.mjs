#!/usr/bin/env node
// Blocks a commit while any decision-record draft is left unresolved.
//
// Reads the "drafts" path from decision-records.config.json (same config
// consumed by the decision-records skill), defaulting to
// "docs/decisions/drafts" when the file is absent or the key is unset.
// Exits 1 and lists the pending drafts if any file remains under that path;
// exits 0 otherwise.

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DEFAULT_DRAFTS_DIR = "docs/decisions/drafts";

function parseArgs(argv) {
  let root = ".";
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--root" && argv[i + 1] !== undefined) {
      root = argv[i + 1];
      i += 1;
    }
  }
  return { root };
}

function resolveDraftsDir(root) {
  const configPath = join(root, "decision-records.config.json");
  if (!existsSync(configPath)) {
    return join(root, DEFAULT_DRAFTS_DIR);
  }
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  return join(root, config.drafts ?? DEFAULT_DRAFTS_DIR);
}

function listFilesRecursively(dir) {
  if (!existsSync(dir)) {
    return [];
  }
  const files = [];
  for (const entry of readdirSync(dir)) {
    const entryPath = join(dir, entry);
    const stats = statSync(entryPath);
    if (stats.isDirectory()) {
      files.push(...listFilesRecursively(entryPath));
    } else if (stats.isFile()) {
      files.push(entryPath);
    }
  }
  return files;
}

export function findPendingDrafts(argv) {
  const { root } = parseArgs(argv);
  const draftsDir = resolveDraftsDir(root);
  const files = listFilesRecursively(draftsDir);
  return files.map((file) => relative(root, file));
}

function main(argv) {
  const pendingDrafts = findPendingDrafts(argv);

  if (pendingDrafts.length === 0) {
    return 0;
  }

  console.error("Commit blocked: unresolved decision-record drafts found:");
  for (const file of pendingDrafts) {
    console.error(`  - ${file}`);
  }
  console.error(
    "Resolve each draft with the decision-records skill (accept, supersede, or retire) before committing.",
  );
  return 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exit(main(process.argv.slice(2)));
}
