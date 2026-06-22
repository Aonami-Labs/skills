---
name: diff-summarizer
description: >
  Turn a git diff, pull request, or set of code changes into a review-ready summary — what
  changed and why, grouped by area, with risk callouts (breaking changes, schema or data
  migrations, security-sensitive edits, config changes, missing tests) and a suggested PR
  title and description. Reads the diff; it does not run, build, or test the code. Use when
  the user pastes a git diff, a PR, a commit range, or asks for a PR description, release
  summary, or review notes from a set of changes.
---

## What this does

Reads a diff and tells a reviewer what they're actually looking at: the intent, the
notable changes grouped by area, and the things that deserve a careful eye. It produces a
clean PR title and description you can paste straight in. It reasons about the code as
written — it does not execute anything.

## Input it accepts

- A unified **git diff** (`git diff`, `git show`, patch text), a **PR** (diff + title/
  body), or a described set of changes.
- Optional: the base branch, the PR's stated goal, and the language/framework.

## Steps

1. **Parse the diff** — files touched, additions/deletions per file, and whether files
   were added, deleted, renamed, or modified.
2. **Group by area** — by feature/module, not file-by-file ("Auth", "API routes", "DB
   schema", "Tests", "Config/CI", "Docs").
3. **Summarise intent** — in 2–4 sentences, what this change set is trying to do, inferred
   from the code (and the stated goal if given).
4. **Risk callouts** — scan specifically for: breaking API/signature changes, DB or data
   migrations, auth/crypto/secrets/permission edits, dependency add/remove/upgrade,
   config or CI changes, large deletions, TODO/FIXME/`console.log`/debug left in, and
   **whether tests were added/updated** for new behaviour.
5. **Draft PR title + description** — concise title; description with a Summary,
   What-changed bullets, and a Risk/Testing note.

## Output format

```
## Intent
<2–4 sentences>

## Changes by area
- **<area>** — <what changed> (<files / +adds/-dels>)

## Risk callouts
- <risk> — <why it matters> (or "None obvious")

## Suggested PR
**Title:** <title>
**Description:**
<Summary · What changed · Risk & testing>
```

## Rules & limits

- **Reads, does not run.** Never claim the code passes, builds, or is bug-free — you have
  not executed it. Describe what the diff does and what to check.
- Don't review style nits; focus on intent, structure, and risk.
- Flag missing tests for new behaviour rather than assuming coverage.
- If the diff is truncated or context is missing, say so and scope the summary.
- No network calls.

## Example

A 9-file diff adding a `/export` endpoint + a migration → Intent: "Adds CSV export for
reports, backed by a new `exports` table." Changes by area: API routes (+120/-4), DB
schema (new migration), Tests (one added). Risk callouts: "New migration — needs a
down-migration check"; "No test for the empty-result path". Suggested PR title:
"Add CSV export for reports" with a paste-ready description.
