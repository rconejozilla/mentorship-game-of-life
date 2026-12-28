#!/bin/sh
# Applies the GitHub settings and branch rulesets this repository expects.
# Safe to re-run: existing rulesets with the same name are updated.
#
# Usage: sh scripts/setup-repo.sh [owner/repo]
# Defaults to the repository of the current checkout. Requires an
# authenticated GitHub CLI (gh) with admin rights on the repository.
set -eu

repo="${1:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}"
rulesets_dir="$(git rev-parse --show-toplevel)/.github/rulesets"

gh api --silent --method PATCH "repos/$repo" \
  -F delete_branch_on_merge=true \
  -F has_discussions=true
echo "Settings applied to $repo."

for file in "$rulesets_dir"/*.json; do
  name="$(node -p "JSON.parse(require('fs').readFileSync(process.argv[1], 'utf8')).name" "$file")"
  id="$(gh api "repos/$repo/rulesets" --jq ".[] | select(.name == \"$name\") | .id")"
  if [ -n "$id" ]; then
    gh api --silent --method PUT "repos/$repo/rulesets/$id" --input "$file"
    echo "Ruleset \"$name\" updated."
  else
    gh api --silent --method POST "repos/$repo/rulesets" --input "$file"
    echo "Ruleset \"$name\" created."
  fi
done
