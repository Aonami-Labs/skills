---
name: aa-testdata-generator
description: >
  Generate schema-valid Account Aggregator (ReBIT) deposit financial-information test
  data — Profile, Summary, and Transactions — in both XML and JSON, from a profile
  description such as salaried-stable, thin-file, self-employed-volatile, gig, or MSME.
  Produces a realistic transaction stream with running balances that reconcile against
  the summary. Synthetic data only. Use when the user wants AA / ReBIT deposit test data,
  sample bank-statement FI data, or fixtures to test an Account Aggregator integration.
---

## What this does

Produces realistic, schema-valid ReBIT `deposit` FI data for testing AA consumers,
statement parsers, and underwriting engines — without using anyone's real bank data.
Balances reconcile: each transaction's `currentBalance` follows from the previous
balance and the transaction amount, and the final balance matches the summary.

## Input it accepts

A profile description and optional parameters:

- **Profile archetype** — one of: `salaried-stable`, `thin-file`, `self-employed-volatile`,
  `gig`, `msme`. (Default: `salaried-stable`.)
- **Months** of history (default 6), **opening balance**, **currency** (default INR),
  optional **seed** for reproducibility, optional masked account number / IFSC.

## Steps

1. **Pick the archetype's parameters** — income amount and cadence, expense pattern,
   volatility, recurring obligations, and balance trend:
   - `salaried-stable`: one regular monthly salary credit, steady EMIs/rent, low volatility.
   - `thin-file`: few transactions, small balances, irregular activity.
   - `self-employed-volatile`: lumpy client credits, variable timing, occasional dips.
   - `gig`: frequent small payout credits across the month, thin buffer.
   - `msme`: high credit/debit volume, supplier payments, GST-like outflows, mandates.
2. **Generate transactions month by month** — income credits, recurring debits (EMI,
   rent, SIP, utilities), and discretionary spends, each with timestamp, mode
   (UPI/NEFT/IMPS/ATM/CASH), and narration. Use the seed so the same input reproduces
   the same output.
3. **Compute running balances** — start from the opening balance; update after each
   transaction; ensure no impossible negatives unless the archetype intends an overdraft.
4. **Build Profile and Summary** — holder profile, account status, and a summary whose
   `currentBalance`, opening/closing figures, and credit/debit counts **reconcile** with
   the generated transactions.
5. **Emit both formats** — well-formed ReBIT XML and the equivalent JSON.

## Output format

```
## Profile: <archetype> · <months> months · seed <seed>
<1-line description of the generated profile>

## JSON
```json
{ "Account": { "Profile": {...}, "Summary": {...}, "Transactions": {...} } }
```

## XML
```xml
<Account>...</Account>
```

## Reconciliation check
Opening <x> + credits <c> − debits <d> = closing <y>  ✓
```

## Rules & limits

- **Synthetic data only.** Never emit anything resembling a real person's account.
  Use clearly fictitious names and masked account numbers.
- Output must be **schema-valid** ReBIT `deposit` shape and **internally reconciled**.
- Same seed + same inputs → identical output.
- No network calls.

## Example

`salaried-stable, 6 months, opening 25000, seed 42` → ~36 transactions: six ₹85,000
salary credits on the 1st, recurring EMI/rent/SIP debits, scattered UPI spends, balances
that reconcile to a closing figure matching the Summary, in both XML and JSON.
