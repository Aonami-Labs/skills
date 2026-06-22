# aonami-indiastack

Developer skills for India's open digital public infrastructure — Account Aggregator
(AA / DEPA) and UPI. Decode artefacts, analyse statements, generate test data. Lean and
dependency-free.

## Install

```
/plugin marketplace add aonami-labs/skills
/plugin install aonami-indiastack@aonami-labs
```

Then just mention what you want.

## Skills

| Skill | What it does | Example invocation |
|-------|--------------|--------------------|
| `consent-decoder` | AA/DEPA consent artefact (JSON, wrapper, or JWS) → plain-language WHO/WHAT/WHY/HOW-OFTEN/HOW-LONG breakdown + transparency flags. **Decodes; does not verify signatures.** | "use consent-decoder on this JWS" |
| `aa-statement-analyzer` | ReBIT `deposit` FI data → monthly cashflow, income & regularity, FOIR, surplus, risk flags, and a transparent weighted cashflow score (math shown). | "analyse this AA statement" |
| `aa-testdata-generator` | Profile description → schema-valid ReBIT `deposit` test data (XML + JSON) with reconciling balances. **Synthetic only.** | "generate salaried-stable AA test data" |
| `upi-link-decoder` | `upi://pay?...` link or QR → "you're about to pay X to Y" + flags for editable/missing amount and missing payee. **Does not validate payee identity.** | "what does this UPI link do?" |

## About the rails

AA (Account Aggregator) / DEPA and UPI are India's public digital rails, governed by the
NPCI / ReBIT / Sahamati ecosystem. These skills are **tooling that sits on top of those
rails** — Aonami Labs contributes the tooling and does not claim ownership of the
standards. Ecosystem collaboration is welcome.

## Limits

These skills **decode, analyse, and generate** — they do not verify signatures, validate
identities, or constitute legal, financial, or credit advice. Treat generated and pasted
data as synthetic/test unless you have validated it. No skill makes network calls.

MIT licensed. See the [repo README](../../README.md) and
[CONTRIBUTING](../../CONTRIBUTING.md).
