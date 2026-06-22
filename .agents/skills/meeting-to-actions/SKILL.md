---
name: meeting-to-actions
description: >
  Turn raw meeting notes or a call transcript into a tight summary, a decisions list, and
  an action table (owner · task · due date). Outputs a copy-ready checklist plus a table,
  and flags any action with no owner or no due date. Use when the user pastes meeting
  notes, a transcript, or standup / sync notes and wants action items, follow-ups, or a
  recap.
---

## What this does

Converts the mess of a meeting into three things people actually use: a short recap,
the decisions that were made, and a clean owner/task/due action list — ready to paste
into Slack, a ticket, or an email.

## Input it accepts

Raw notes, bullet fragments, or a full transcript (with or without speaker labels).
Works on a single meeting at a time.

## Steps

1. **Summarise** the meeting in 2–4 sentences: purpose and the main outcomes.
2. **Extract decisions** — anything settled or agreed. State each as a standalone fact.
3. **Extract actions** — every commitment or follow-up. For each, capture the **owner**
   (who said they'd do it, or who it was assigned to), the **task**, and the **due date**
   if mentioned. Normalise relative dates ("by Friday", "next week") to an absolute date
   when the meeting date is known; otherwise keep the phrase and flag it.
4. **Flag incomplete actions** — no owner, or no due date.
5. **Emit** a copy-ready checklist and an action table.

## Output format

```
## Summary
<2–4 sentences>

## Decisions
- <decision>

## Actions
- [ ] <owner> — <task> (due <date>)
- [ ] ...

| Owner | Task | Due |
| ... |

## Needs follow-up
- <action missing an owner or a date> (or "None")
```

## Rules & limits

- **Do not invent owners or dates.** If unstated, leave blank and list under
  "Needs follow-up". Don't guess who owns something.
- Distinguish a **decision** (already settled) from an **action** (still to do).
- Keep tasks as imperative phrases ("Send the revised deck"), not full sentences.
- No network calls.

## Example

Standup notes → 3-sentence recap; decisions ("Ship v0.2 Friday"); actions
(`Priya — finalise pricing page (due 2026-06-03)`, `Sam — file the API bug`), with
Sam's missing due date surfaced under "Needs follow-up".
