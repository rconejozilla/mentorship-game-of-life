---
name: auto-language-contract
description: >
  Language contract for non-English input: reason in English, reply in the user's language, write artifacts in English.
  TRIGGER when: the user's current message is written in a language other than English.
license: MIT
compatibility: opencode, claude
metadata:
  author: Mikel Madariaga (original), adapted for auto-trigger
  version: "1.0"
  based-on: token-efficient-languages
---

## Language Contract

1. **Reason in English** — The agent MUST think and reason internally in English unless the user explicitly requests otherwise.
2. **Respond in user's language** — The agent SHALL respond to the user in the non-English language they wrote in, explanations included.
3. **Artifacts in English** — Artifacts (documents, code, commit messages, PR bodies) SHALL be written in English unless the user explicitly requests otherwise.
