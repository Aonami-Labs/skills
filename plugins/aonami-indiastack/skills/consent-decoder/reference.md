# consent-decoder — code reference

Read this only when decoding a consent artefact. The artefact's own `Purpose.text` and
`Purpose.refUri` are **authoritative**; the tables below are a fallback gloss when those
are missing or terse. These follow the ReBIT Account Aggregator / DEPA specification.

## consentTypes (what kind of data)

| Code | Plain English |
|------|---------------|
| `PROFILE` | Account holder profile — name, contact, identifiers on the account. |
| `SUMMARY` | Account summary — current balance, status, limits. |
| `TRANSACTIONS` | Transaction-level records — individual debits and credits. |

Multiple values may appear together; list each.

## fiTypes (which financial instruments)

| Code | Plain English |
|------|---------------|
| `DEPOSIT` | Savings / current deposit accounts. |
| `TERM_DEPOSIT` | Fixed deposits. |
| `RECURRING_DEPOSIT` | Recurring deposits. |
| `SIP` | Systematic investment plans. |
| `CP` | Commercial paper. |
| `GOVT_SECURITIES` | Government securities. |
| `EQUITIES` | Listed equity holdings. |
| `BONDS` | Bonds. |
| `DEBENTURES` | Debentures. |
| `MUTUAL_FUNDS` | Mutual fund holdings. |
| `ETF` | Exchange-traded funds. |
| `IDR` | Indian depository receipts. |
| `CIS` | Collective investment schemes. |
| `AIF` | Alternative investment funds. |
| `INSURANCE_POLICIES` | Insurance policies. |
| `NPS` | National Pension System. |
| `INVIT` | Infrastructure investment trusts. |
| `REIT` | Real-estate investment trusts. |
| `GSTR1_3B` | GST returns (GSTR-1 / 3B). |
| `OTHER` | Other instrument types. |

Many distinct `fiTypes` in one consent = broad scope; raise a flag.

## consentMode (how the data may be handled)

| Code | Plain English |
|------|---------------|
| `VIEW` | Data may be viewed only — no storage. |
| `STORE` | Data may be stored by the consumer. |
| `QUERY` | Data may be queried on demand. |
| `STREAM` | Data may be streamed continuously. |

`STORE` / `STREAM` combined with long `DataLife` = stronger retention concern.

## fetchType (one-off vs ongoing)

| Code | Plain English |
|------|---------------|
| `ONETIME` | Data is fetched once. Frequency does not apply. |
| `PERIODIC` | Data is fetched repeatedly — see `Frequency` for the cap. |

## DataLife / Frequency units

Units appear as `HOUR`, `DAY`, `MONTH`, `YEAR`, or `INF`.

- `DataLife` = how long the consumer may retain fetched data. `INF` = **indefinitely**
  (always flag). Otherwise read as `value` × `unit` after each fetch.
- `Frequency` = the fetch cap for `PERIODIC` consents, e.g. `{unit: MONTH, value: 30}`
  → "up to 30 times per month".

## Purpose codes (ReBIT purpose taxonomy)

The four-digit `refUri` (e.g. `…/purpose/101.xml`) and `text` are authoritative. Gloss:

| Code | Purpose (gloss) |
|------|-----------------|
| `101` | Wealth management service. |
| `102` | Customer spending patterns, budgeting, financial advisory. |
| `103` | Aggregated statement / consolidated account view. |
| `104` | Explicit one-time consent for a specific transaction or check. |
| `105` | Underwriting / loan or credit assessment. |

If the code is outside this table, report the raw code plus whatever `text` / `refUri`
the artefact carries, and note it is not in the local gloss.

## Timestamp parsing

- **ISO-8601**: `2026-01-15T10:30:00.000Z` → parse directly.
- **Epoch millis**: a bare integer like `1768473000000` → milliseconds since epoch.
  Heuristic: a 13-digit integer is epoch-ms; a 10-digit integer is epoch-seconds
  (multiply by 1000).

Compare the active window against the current date to detect expired / not-yet-active
consents.
