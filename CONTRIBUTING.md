# Contributing

This repo is a small framework with a simple rule: **a skill is a folder with a
`SKILL.md`.** Add the folder, and every supported agent discovers it. There is no
registry to edit, no build step, no runtime to wire up.

## The model

- **Skill** — a folder containing a `SKILL.md` (and optional sibling reference files).
- **Plugin** — a folder under `plugins/` bundling related skills, with a
  `.claude-plugin/plugin.json`.
- **Marketplace** — this repo, catalogued in `.claude-plugin/marketplace.json`.

A `SKILL.md` is the open standard that works across Claude Code, Codex CLI, Cursor,
Gemini CLI, and GitHub Copilot. Claude-specific keys are safely ignored by other agents.

## How `description` drives triggering

The `description` field is how the agent decides *when* to load your skill. Write it to
mention the exact nouns and inputs a user would type — "consent artefact", "JWS",
"UPI link", "messy text", "PDF contract". One tight paragraph, and say when to use it.
This field is the product surface; spend real effort on it.

## SKILL.md structure

```markdown
---
name: my-skill                 # lowercase, digits, hyphens; MUST equal the folder name
description: >                  # one paragraph; the trigger — mention inputs + when to use
  What it does, the inputs it accepts, and when the agent should reach for it.
---

## What this does
## Input it accepts
## Steps              # numbered, deterministic
## Output format
## Rules & limits     # the honest "does not…" lines
## Example
```

The body is instructions to the agent, not prose for humans.

### Progressive disclosure

If a skill needs reference data (code tables, dictionaries), put it in a sibling file
(`reference.md` or `codes.json`) in the skill folder and tell the agent to read it only
when needed. Keep `SKILL.md` lean.

## Adding a skill

1. Create `plugins/<plugin>/skills/<your-skill>/SKILL.md`. The folder name and the
   `name:` in frontmatter must match.
2. Add any sibling reference files in the same folder.
3. Regenerate the cross-agent discovery mirrors:
   ```
   node scripts/sync-discovery.mjs
   ```
4. Validate:
   ```
   node scripts/validate-skills.mjs
   ```
5. Test locally:
   ```
   claude --plugin-dir ./plugins/<plugin>
   ```
   Then mention the skill the way a user would and confirm it triggers.

You do **not** need to register the skill anywhere else — it is discovered by its folder.

## The Aonami quality bar

- **Lean.** Zero or minimal runtime dependencies. No frameworks. One thing, done well.
- **Deterministic core, AI narrates.** Where a skill computes (a score, a decode), the
  logic is auditable and shown; the model explains, it does not invent.
- **Honest scope.** Say what the skill does *and does not* do (e.g. "decodes, does not
  verify signatures"). State limits in `Rules & limits`.
- **Self-contained.** No network calls unless explicitly stated and justified.

## Copy-paste template

```markdown
---
name: skill-name
description: >
  One paragraph describing what this does, the inputs it accepts, and exactly when the
  agent should use it — name the nouns a user would type.
---

## What this does
Short statement of the job.

## Input it accepts
The shapes / formats you handle.

## Steps
1. ...
2. ...

## Output format
The exact structure you emit.

## Rules & limits
- What it does NOT do.
- No network calls.

## Example
A short worked example.
```
