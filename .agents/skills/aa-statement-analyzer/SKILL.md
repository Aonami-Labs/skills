---
name: aa-statement-analyzer
description: >
  Analyse Account Aggregator (ReBIT) deposit-account financial information — XML or JSON
  with Profile / Summary / Transactions — into a cashflow picture: monthly inflow and
  outflow, detected income and its regularity, recurring obligations and FOIR, monthly
  surplus, risk flags (cheque/mandate bounces, negative balance, income gaps), and a
  transparent weighted cashflow score with its component breakdown. The engine computes;
  the agent narrates and shows the math. Use when the user pastes or references an AA
  bank statement, ReBIT deposit FI data, or asks to score / underwrite cashflow from
  Account Aggregator data.
---

## What this does

Reads ReBIT `deposit` financial-information data and produces a lender-style cashflow
analysis a human can audit. Every number is traceable to transactions in the input.
It computes a cashflow score with an explicit, weighted component breakdown — no opaque
verdicts.

## Input it accepts

- ReBIT AA **`deposit`** FI data as **XML** (`<Account>` with `<Profile>`, `<Summary>`,
  `<Transactions>`) or the equivalent **JSON**.
- Multiple accounts: analyse each, then consolidate.
- Transactions carry `type` (CREDIT/DEBIT), `amount`, `transactionTimestamp`,
  `narration`, `currentBalance`, `mode` (e.g. UPI, NEFT, CASH, ATM).

## Steps

1. **Parse** profile, summary, and all transactions. Sort by timestamp. Bucket by
   calendar month.
2. **Inflow / outflow per month** — sum credits and debits per month.
3. **Detect income** — recurring credits of similar amount on a similar day-of-month,
   and/or narrations suggesting salary/payout. Report amount, source, and **regularity**
   (how many of the observed months had it).
4. **Detect recurring obligations** — EMIs, rent, SIPs, mandates: recurring debits of
   stable amount. Sum them as monthly obligations.
5. **FOIR** = recurring obligations ÷ detected monthly income. Report as a percentage.
6. **Surplus** = average monthly inflow − average monthly outflow.
7. **Risk flags** — cheque/mandate bounce narrations, negative/zero balance days, months
   with no detected income (income gaps), high outflow volatility, balance trending down.
8. **Cashflow score (0–100)** — transparent weighted sum. Default weights (state them):
   - Income regularity — 30
   - Surplus ratio (surplus ÷ inflow) — 25
   - FOIR (inverse: lower is better) — 20
   - Balance stability (low volatility, no negatives) — 15
   - Absence of bounces — 10
   Show each component's raw value, its 0–1 normalisation, the weight, and the
   contribution. The score is the sum of contributions. **Show the math.**

## Output format

```
## Cashflow overview
<2–3 sentence narration>

## Monthly cashflow
| Month | Inflow | Outflow | Net | Closing balance |

## Income
Detected income: <amount> from <source>. Regularity: <n>/<m> months.

## Obligations & FOIR
Recurring obligations: <amount>/mo. FOIR: <pct>%.

## Surplus
Avg monthly surplus: <amount>.

## Risk flags
- <flag> … (or "None detected")

## Cashflow score: <score>/100
| Component | Raw | Normalised | Weight | Contribution |
(sum of contributions = score)
```

## Rules & limits

- **Engine computes, agent narrates.** Never assert a number you cannot tie back to the
  transactions; always show the component math behind the score.
- Treat data as **synthetic / test data unless the user confirms it is validated**.
- Not a credit decision and not financial advice — it is a cashflow summary.
- If months are sparse or the window is short, say so and lower confidence rather than
  extrapolating.
- No network calls.

## Example

Given 6 months of a salaried account, expect: ~₹85k regular monthly credit (6/6 months),
₹22k EMIs + ₹15k rent obligations (FOIR ≈ 44%), ~₹18k average surplus, no bounces, and a
score around 72/100 with the salary regularity and surplus components doing most of the
lifting — each shown in the breakdown table.
