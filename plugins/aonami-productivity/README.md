# aonami-productivity

Everyday agent skills. Lean, dependency-free, one thing each.

## Install

```
/plugin marketplace add aonami-labs/skills
/plugin install aonami-productivity@aonami-labs
```

Then just mention what you want.

## Skills

| Skill | What it does | Example invocation |
|-------|--------------|--------------------|
| `text-to-table` | Messy pasted text → clean, typed table (Markdown + CSV); flags ambiguous rows. | "turn this into a table" |
| `contract-auditor` | Contract / policy → plain-language summary, obligations, risk flags, each citing the clause. | "audit this contract" |
| `meeting-to-actions` | Notes / transcript → summary, decisions, and an owner·task·due action table. | "pull action items from these notes" |
| `testdata-forge` | Any described schema → realistic synthetic JSON/CSV with referential integrity and a seed. | "generate 30 fake orders for this schema" |
| `csv-profiler` | CSV / dataset → per-column type, nulls, distributions, and data-quality flags. Describes, doesn't clean. | "profile this CSV" |
| `changelog-writer` | Commits / PRs → grouped changelog (Keep a Changelog) with a suggested SemVer bump. | "write release notes from these commits" |
| `email-drafter` | Brief or thread → ready-to-send email with subject options and a TL;DR, in your tone. | "reply declining this, stay warm" |
| `diff-summarizer` | Git diff / PR → review-ready summary, risk callouts, and a PR title + description. Reads, doesn't run. | "summarise this diff into a PR" |
| `api-mock-generator` | Endpoint / schema → mock responses incl. error & edge states, seeded. Synthetic, doesn't call the API. | "mock responses for GET /orders" |

## Limits

`contract-auditor` is a plain-language review, **not legal advice**. `testdata-forge` and
`api-mock-generator` produce **synthetic data only**. `csv-profiler` describes data but
does not clean it; `diff-summarizer` reads a diff but does not run the code. No skill makes
network calls.

MIT licensed. See the [repo README](../../README.md) and
[CONTRIBUTING](../../CONTRIBUTING.md).
