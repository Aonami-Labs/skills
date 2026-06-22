---
name: consent-decoder
description: >
  Decode an Account Aggregator (AA / DEPA) consent artefact — raw ConsentDetail JSON,
  a full artefact wrapper ({ver, txnid, ConsentDetail, ...}), or a signed JWS token
  (header.payload.signature) — into a plain-language breakdown of who wants the data,
  what data, why, how it will be used, how often it is fetched, and how long it is held.
  Flags broad scope, long or indefinite retention, expired windows, and the fact that a
  signature is present but unverified. Decodes only; does not verify signatures.
  Use whenever the user pastes or references an AA consent artefact, a ConsentDetail
  block, a DEPA consent, or a JWS / JWT consent token.
---

## What this does

Turns an Account Aggregator consent artefact into a clear, six-part summary a human can
actually reason about. AA consent JSON is dense and uses coded fields (`PROFILE`,
`fiType`, `PERIODIC`, `DataLife` units, purpose code `101`). This skill normalises the
shape, maps every code to plain English using `reference.md`, and surfaces the privacy
decisions that matter: scope, frequency, and retention.

It is a **decoder and explainer**, not a validator. It never checks cryptographic
signatures, never calls a network, and never offers legal advice.

## Input it accepts

Accept any one of these three shapes. Detect which you were given:

1. **Raw `ConsentDetail` JSON** — the inner object. May be PascalCase
   (`ConsentDetail`, `DataConsumer`, `FIDataRange`) or camelCase
   (`consentDetail`, `dataConsumer`, `fiDataRange`). Handle both.
2. **Full artefact wrapper** — `{ "ver": ..., "txnid": ..., "consentId": ...,
   "status": ..., "ConsentDetail": {...} }` or similar. Reach into the nested
   `ConsentDetail` / `consentDetail`.
3. **Signed JWS / JWT** — three base64url segments joined by dots:
   `header.payload.signature`. Decode **segment 0 (header)** and **segment 1
   (payload)** with base64url; the payload is (or contains) the consent JSON.
   **Do not** verify segment 2. Treat the presence of a signature as an
   unverified-authenticity flag, not a guarantee.

Timestamps may be **ISO-8601** (`2026-01-15T10:30:00.000Z`) or **epoch milliseconds**
(`1768473000000`). Detect and parse both. Retention units use ISO-8601-style period
fields and the literal `INF` for "indefinitely".

## Steps

1. **Detect the input shape.** If it contains two `.` and the segments are base64url,
   treat it as a JWS: base64url-decode segments 0 and 1 (pad to a multiple of 4, swap
   `-_` for `+/`). If it is JSON with a top-level `ConsentDetail`/`consentDetail`, unwrap
   it. Otherwise treat the object itself as the `ConsentDetail`.
2. **Normalise keys.** Build a case-insensitive view so PascalCase and camelCase resolve
   to the same fields. Identify: `consentStart`, `consentExpiry`, `consentMode`,
   `fetchType`, `consentTypes`, `fiTypes`, `DataConsumer`, `DataProvider`, `Customer`,
   `Purpose` (`code`, `refUri`, `text`, `Category`), `FIDataRange` (`from`, `to`),
   `DataLife` (`unit`, `value`), `Frequency` (`unit`, `value`), `DataFilter`.
3. **Map codes to plain English** using `reference.md` (read it now). Map
   `consentTypes`, `fiTypes`, `consentMode`, `fetchType`, and the purpose `code`.
   The artefact's own `Purpose.text` / `refUri` is **authoritative** — if present, lead
   with it and use the code table only as a fallback gloss.
4. **Build the six fact groups** (see Output format). Keep three durations distinct and
   never conflate them:
   - **Active window** = `consentStart` → `consentExpiry` (when fetching is allowed).
   - **Data range** = `FIDataRange.from` → `to` (the historical span of data pulled).
   - **Retention** = `DataLife` (how long the consumer may keep data after fetch;
     `INF` = indefinitely).
5. **Write one plain-language summary paragraph** — two or three sentences a
   non-specialist understands: who gets what, why, how often, for how long.
6. **Emit transparency flags** (see Rules & limits) for anything a privacy-conscious
   user should notice.

## Output format

Render in this order:

```
## Consent summary
<one plain-language paragraph>

## The facts
**WHO**        — Data consumer (FIU) and the customer (AA handle).
**WHAT DATA**  — fiTypes + consentTypes, plus any DataFilter, in plain words.
**PURPOSE**    — Purpose.text (authoritative) + code gloss + category.
**HOW USED**   — consentMode + fetchType, explained.
**HOW OFTEN**  — Frequency (e.g. "up to 30 times per month") for PERIODIC; "one-time" for ONETIME.
**DURATION**   — Active window · Data range · Retention (DataLife), each labelled separately.

## Transparency flags
- <flag> … (omit the section if none)
```

End with the standing note: *Decoded, not verified. Not legal advice.*

## Rules & limits

- **Decodes; does not verify authenticity.** Never claim a signature is valid. If a JWS
  signature segment is present, always flag: "Signature present but NOT verified by this
  skill."
- **Not legal advice.** Describe what the artefact says; do not advise on consent.
- Raise a transparency flag for each of these when true:
  - **Long / indefinite retention** — `DataLife` is `INF`, or value implies > 12 months.
  - **Broad scope** — many `fiTypes`, or `consentTypes` includes `TRANSACTIONS` /
    `PROFILE` together with a long window.
  - **High frequency** — `PERIODIC` with a high `Frequency` value relative to its unit.
  - **Expired / not yet active** — now is outside `consentStart`→`consentExpiry`
    (compare against the current date).
  - **Data range exceeds active window** — historical pull far longer than the fetch
    window.
- If a required field is missing or unparseable, say so plainly rather than guessing.
- No network calls. Everything is computed from the pasted artefact.

## Example

A user pastes this JWS (line-wrapped here for readability — it is one token):

```
eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXUyJ9.eyJDb25zZW50RGV0YWlsIjp7ImNvbnNlbnRTdGFydCI6IjIwMjYtMDEtMDFUMDA6MDA6MDAuMDAwWiIsImNvbnNlbnRFeHBpcnkiOiIyMDI3LTAxLTAxVDAwOjAwOjAwLjAwMFoiLCJjb25zZW50TW9kZSI6IlNUT1JFIiwiZmV0Y2hUeXBlIjoiUEVSSU9ESUMiLCJjb25zZW50VHlwZXMiOlsiVFJBTlNBQ1RJT05TIiwiUFJPRklMRSIsIlNVTU1BUlkiXSwiZmlUeXBlcyI6WyJERVBPU0lUIl0sIkRhdGFDb25zdW1lciI6eyJpZCI6ImxlbmRlci5leGFtcGxlLmNvbSJ9LCJDdXN0b21lciI6eyJpZCI6Ijk4NzY1NDMyMTBAYWFob21lIn0sIlB1cnBvc2UiOnsiY29kZSI6IjEwMSIsInJlZlVyaSI6Imh0dHBzOi8vYXBpLnJlYml0Lm9yZy5pbi9hYS9wdXJwb3NlLzEwMS54bWwiLCJ0ZXh0IjoiV2VhbHRoIG1hbmFnZW1lbnQgc2VydmljZSIsIkNhdGVnb3J5Ijp7InR5cGUiOiJQZXJzb25hbCBGaW5hbmNlIn19LCJGSURhdGFSYW5nZSI6eyJmcm9tIjoiMjAyNS0wMS0wMVQwMDowMDowMC4wMDBaIiwidG8iOiIyMDI2LTAxLTAxVDAwOjAwOjAwLjAwMFoifSwiRGF0YUxpZmUiOnsidW5pdCI6IllFQVIiLCJ2YWx1ZSI6Mn0sIkZyZXF1ZW5jeSI6eyJ1bml0IjoiTU9OVEgiLCJ2YWx1ZSI6MzB9fX0.c2lnbmF0dXJlLXBsYWNlaG9sZGVyLW5vdC12ZXJpZmllZA
```

Decoding segment 1 (payload) yields a `ConsentDetail`. Expected output:

```
## Consent summary
Lender (lender.example.com) is requesting one year of read access to the deposit-account
data of the customer 9876543210@aahome, to provide a wealth-management service. It will
fetch transactions, profile, and summary data periodically — up to 30 times a month — and
may store the data for 2 years after fetch.

## The facts
WHO        — Consumer: lender.example.com (FIU). Customer: 9876543210@aahome.
WHAT DATA  — Deposit accounts. Transactions + profile + summary.
PURPOSE    — "Wealth management service" (code 101, Personal Finance). refUri provided.
HOW USED   — Mode STORE (data may be stored, not just viewed). Fetch PERIODIC.
HOW OFTEN  — Up to 30 times per month.
DURATION   — Active window: 2026-01-01 → 2027-01-01 (1 year).
             Data range:    2025-01-01 → 2026-01-01 (1 year of history).
             Retention:     2 years after fetch (DataLife).

## Transparency flags
- Broad scope: transactions + profile + summary over a one-year window.
- Long retention: data may be kept for 2 years after each fetch.
- High frequency: up to 30 fetches per month.
- Signature present but NOT verified by this skill.

Decoded, not verified. Not legal advice.
```
