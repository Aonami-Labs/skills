# Aonami Labs · Skills

**Lean agent skills. Install once. Reach for one when you need it.**

A small, curated marketplace of [Agent Skills](https://code.claude.com/docs/en/skills) from [Aonami Labs](https://labs.aonamitech.com) — the open-source unit of Aonami. Each skill does one thing, with no heavy dependencies, and loads only when it's relevant. Built on the open `SKILL.md` standard, so they work in Claude Code, Codex CLI, Cursor, Gemini CLI, and GitHub Copilot.

---

## Install

Add the marketplace, then install the pack(s) you want:

```bash
/plugin marketplace add aonami-labs/skills
/plugin install aonami-productivity@aonami-labs
/plugin install aonami-indiastack@aonami-labs
```

Then just mention what you want — the right skill loads itself:

> "Turn this into a table."
> "Use consent-decoder on this JWS."
> "Analyze this bank statement."

Not on Claude Code? The `SKILL.md` format is an open standard — clone the repo and point your agent at `plugins/**/skills` (Codex CLI and Gemini CLI also discover `/.agents/skills` and `/.gemini/skills`).

---

## Catalogue

### `aonami-productivity` — everyday skills

| Skill | What it does | Try it |
|---|---|---|
| `text-to-table` | Messy pasted text → clean, typed table (Markdown + CSV); flags ambiguous rows instead of guessing | "make this a table" |
| `contract-auditor` | Summarises a contract/policy, lists obligations & deadlines, flags auto-renewal / liability clauses (cites each) | "audit this contract" |
| `meeting-to-actions` | Notes or transcript → summary, decisions, and an owner · task · due action table | "pull action items from these notes" |
| `testdata-forge` | Realistic synthetic test data for any described schema, as JSON/CSV, seeded for reproducibility | "generate 50 fake orders" |
| `csv-profiler` | Profile a CSV/dataset — column types, nulls, distributions, and data-quality flags; describes, doesn't clean | "profile this CSV" |
| `changelog-writer` | Commits or PRs → a grouped changelog (Keep a Changelog) with a suggested SemVer bump | "write release notes from these commits" |
| `email-drafter` | A brief or a pasted thread → a ready-to-send email with subject options and a TL;DR, in your tone | "reply declining this, stay warm" |
| `diff-summarizer` | A git diff or PR → review-ready summary, risk callouts, and a PR title + description; reads, doesn't run | "summarise this diff into a PR" |
| `api-mock-generator` | An endpoint/schema → mock responses incl. error & edge states, seeded; synthetic, doesn't call the API | "mock responses for GET /orders" |

### `aonami-indiastack` — India Stack developer skills

| Skill | What it does | Try it |
|---|---|---|
| `consent-decoder` | Decode an AA/DEPA consent artefact (JSON, full wrapper, or signed JWS) into plain English: who, what data, why, how often, how long + retention; flags broad scope & indefinite retention | "decode this consent artefact" |
| `aa-statement-analyzer` | ReBIT `deposit` statement → income, recurring obligations, FOIR, surplus, risk flags, and a transparent cashflow score (shows the math) | "analyze this AA statement" |
| `aa-testdata-generator` | Generate schema-valid ReBIT `deposit` test data (Profile/Summary/Transactions) with reconciling balances, from a profile (salaried, gig, MSME…) | "generate AA test data for a thin-file salaried user" |
| `upi-link-decoder` | Parse a `upi://pay?...` link/QR intent into "you're about to pay X to Y"; flags editable/missing amount or payee | "decode this UPI link" |

---

## Why these exist

Aonami Labs builds internal tools and releases them for developers to use, fork, and improve. These skills are the small, sharp pieces of our own workflow — packaged so you can drop them into your agent and get value in seconds, not set up a framework.

The **India Stack** skills are built on India's open digital public infrastructure — Account Aggregator / DEPA and UPI. Those rails belong to the ecosystem (RBI/ReBIT, NPCI, Sahamati and the wider community); Aonami Labs is contributing developer tooling on top of them, and we welcome collaboration with the people building that infrastructure.

A note on honesty, because it matters here: skills that *decode* do not *verify*. `consent-decoder` reads an artefact and tells you what it says — it does not check the signature's authenticity. `contract-auditor` is not legal advice. The skills say what they don't do, on purpose.

---

## Contributing

A skill is just a folder with a `SKILL.md`. Adding one takes minutes — see [CONTRIBUTING.md](./CONTRIBUTING.md) for the template, the quality bar, and how to test locally with `claude --plugin-dir`.

The bar: lean, one thing well, deterministic core where there's logic, honest about limits.

---

## License

MIT — see [LICENSE](./LICENSE). Use it, fork it, ship it.
