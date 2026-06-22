---
name: contract-auditor
description: >
  Read a pasted or attached contract, agreement, policy, terms of service, NDA, lease, or
  SOW and produce a plain-language summary, a list of concrete obligations / deadlines /
  dollar amounts, and risk flags — auto-renewal, unilateral-change clauses, liability
  caps, indemnities, exclusivity, termination penalties, governing law — each citing the
  clause it came from. Not legal advice. Use when the user shares a contract or policy and
  wants it summarised, reviewed, or checked for risky terms.
---

## What this does

Turns dense legal text into something a non-lawyer can act on: what the agreement is, what
you must do and by when, what it costs, and which clauses deserve a closer look — with a
citation back to the source clause for every claim.

## Input it accepts

A contract or policy pasted inline or attached (text, Markdown, or extracted from a PDF/
DOCX). Works on a full document or a single clause.

## Steps

1. **Identify the document** — type, the parties, the effective date, and the term.
2. **Summarise** in plain language: what each party gives and gets, in 3–6 sentences.
3. **Extract obligations** — each duty, who owes it, any deadline or notice period, and
   any dollar amount. Cite the clause (number or short quote).
4. **Extract money** — fees, penalties, caps, late charges, escalation — with clause cite.
5. **Risk flags** — scan specifically for: auto-renewal / evergreen terms, unilateral
   change / amendment rights, liability caps and exclusions, broad indemnities,
   exclusivity / non-compete, termination-for-convenience asymmetry, assignment
   restrictions, governing-law / arbitration venue, data / IP ownership. Flag each with
   the clause and one line on why it matters.
6. **Note gaps** — common protections that appear absent (e.g. no liability cap, no
   termination right).

## Output format

```
## What this is
<type, parties, term, effective date>

## Summary
<plain-language paragraph>

## Obligations & deadlines
| Who | Obligation | Deadline / notice | Amount | Clause |

## Money
| Item | Amount | Clause |

## Risk flags
- <flag> — <why it matters> (clause <ref>)

## Possible gaps
- <missing protection>
```

End with: *Plain-language review, not legal advice. Have a qualified lawyer review
anything you intend to sign.*

## Rules & limits

- **Not legal advice.** Describe and flag; do not advise whether to sign or how to
  negotiate beyond pointing at the clause.
- **Cite everything.** Every obligation, amount, and flag must reference a clause; if you
  cannot locate the source, say so rather than asserting it.
- Do not infer terms that are not in the text. Note absence as a gap, not a fact.
- No network calls.

## Example

A SaaS MSA → summary of the service and term; an obligations table (customer pays within
30 days; vendor maintains 99.5% uptime); flags for a 12-month auto-renewal with 60-day
notice, a liability cap at fees paid in the prior 12 months, and a unilateral price-change
clause — each citing its section.
