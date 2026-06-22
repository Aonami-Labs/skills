---
name: email-drafter
description: >
  Draft a new email or a reply from a short brief or a pasted thread, in a specified tone
  and length. Produces subject-line options, a structured body, and a one-line TL;DR;
  adapts register (direct, warm, formal, apologetic, firm) and keeps it tight. Handles
  common jobs: follow-up, decline, ask, intro, status update, apology, nudge. Use when the
  user wants to write, reply to, follow up on, decline, or chase an email, or pastes a
  thread and asks for a response.
---

## What this does

Writes the email you were dreading — clear, appropriately toned, and short. Give it a
one-line intent or a thread to reply to; it returns a ready-to-send draft plus subject
options, without the throat-clearing and filler that makes email painful.

## Input it accepts

- A **brief**: who it's to, the goal, and any facts to include ("decline the vendor demo,
  stay warm, leave the door open").
- A **pasted thread** to reply to (it reads context and matches the thread's formality).
- Optional knobs: **tone** (direct / warm / formal / apologetic / firm), **length**
  (one-liner / short / standard), and the sender's name for the sign-off.

## Steps

1. **Identify the job** — new send vs reply; the single outcome the email should drive
   (a yes, a meeting, an answer, a graceful no).
2. **Set tone & length** — use the requested ones; otherwise infer from the thread and
   default to **warm-direct, short**.
3. **Structure the body** — opening line that states purpose, 1–3 short supporting
   sentences, one clear ask or next step, sign-off. No preamble, no "I hope this finds
   you well" unless the tone calls for it.
4. **Write subject options** — 2–3, specific, under ~6 words.
5. **Add a TL;DR** — one line summarising the ask, for skimmers.

## Output format

```
## Subject options
1. <option>
2. <option>

## TL;DR
<one line>

## Draft
<greeting>,

<body>

<sign-off>
<name>

## Notes
- <assumptions made / blanks to fill> (or omit)
```

## Rules & limits

- **Don't invent facts** — names, dates, numbers, commitments. Leave a `[bracketed blank]`
  where the user must fill in, and list it under Notes.
- Match the recipient's formality from the thread; never get more casual than they were.
- Keep it short by default. One clear ask per email.
- For a decline or apology: be direct and kind; don't over-apologise or over-explain.
- No network calls and it does **not** send — it drafts.

## Example

Brief: *"reply to this thread declining the partnership, warm, keep door open, I'm Dana."*
→ Subjects: "Re: Partnership — thank you", "Following up". TL;DR: "Passing for now, open to
revisiting next year." Draft: warm two-line decline, one sentence of genuine reason, an
open-door line, signed "Dana". Notes: "[reason] left as a blank — add the real one."
