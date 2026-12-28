import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { isProtectedBranch } from "../scripts/check-branch.mjs";
import { validate } from "../scripts/check-commit-message.mjs";
import { findPendingDrafts } from "../scripts/check-no-draft-decisions.mjs";

test("accepts a well-formed single-line subject", () => {
  assert.deepEqual(validate("docs: translate docs to English"), []);
});

test("accepts the agent type", () => {
  assert.deepEqual(validate("agent: add commit-conventions skill"), []);
});

test("rejects an unknown type", () => {
  const errors = validate("stuff: rename variables");
  assert.equal(errors.length, 1);
  assert.match(errors[0], /Conventional Commits format/);
});

test("rejects a body with no BREAKING CHANGE footer", () => {
  const errors = validate("feat: add controls\n\nSome extra body line.");
  assert.equal(errors.length, 1);
  assert.match(errors[0], /single line/);
});

test("accepts a multi-line message documenting a breaking change", () => {
  const message =
    "feat!: rename the public API\n\nBREAKING CHANGE: renamed start() to run().";
  assert.deepEqual(validate(message), []);
});

test("rejects a Copilot co-authorship trailer", () => {
  const message =
    "docs: update readme\n\nCo-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>";
  const errors = validate(message);
  assert.ok(errors.some((error) => /AI-authorship trailer/.test(error)));
});

test("ignores comment lines like git leaves in the editor buffer", () => {
  const message = "docs: update readme\n# Please enter the commit message";
  assert.deepEqual(validate(message), []);
});

function project(t) {
  const root = mkdtempSync(join(tmpdir(), "project-guardrails-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

test("reports no pending drafts when the drafts directory is absent", (t) => {
  const root = project(t);
  assert.deepEqual(findPendingDrafts(["--root", root]), []);
});

test("reports every file left under the configured drafts directory", (t) => {
  const root = project(t);
  mkdirSync(join(root, "docs/decisions/drafts/adr"), { recursive: true });
  writeFileSync(join(root, "docs/decisions/drafts/adr/pending.md"), "draft");
  assert.deepEqual(findPendingDrafts(["--root", root]), [
    "docs/decisions/drafts/adr/pending.md",
  ]);
});

test("honors a custom drafts path from decision-records.config.json", (t) => {
  const root = project(t);
  writeFileSync(
    join(root, "decision-records.config.json"),
    JSON.stringify({ drafts: "proposals" }),
  );
  mkdirSync(join(root, "proposals"), { recursive: true });
  writeFileSync(join(root, "proposals/pending.md"), "draft");
  assert.deepEqual(findPendingDrafts(["--root", root]), ["proposals/pending.md"]);
});

test("protects main", () => {
  assert.equal(isProtectedBranch("main"), true);
});

test("allows kata and working branches", () => {
  assert.equal(isProtectedBranch("kata/01-agents"), false);
  assert.equal(isProtectedBranch("kata/01-agents-alice"), false);
  assert.equal(isProtectedBranch("chore/kata-base-setup"), false);
});

test("allows a detached HEAD", () => {
  assert.equal(isProtectedBranch(""), false);
});
