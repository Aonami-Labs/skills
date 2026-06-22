---
name: upi-link-decoder
description: >
  Decode a UPI payment intent link (upi://pay?...) or a UPI QR payload into a plain-language
  "you're about to pay X to Y" breakdown — payee VPA (pa), payee name (pn), amount (am),
  note (tn), merchant code (mc), reference (tr), currency (cu). Flags an editable or
  missing amount and a missing payee name. Decodes the link only; does not validate the
  payee's identity or that the VPA is genuine. Use when the user pastes a upi:// link,
  a UPI QR string, or asks what a UPI payment link will do.
---

## What this does

Parses a UPI deep-link / QR string and explains, in one clear sentence plus a fact table,
exactly what a payment app would prefill if the user tapped it: who gets paid, how much,
and what is fixed vs editable. It is a **decoder** — it cannot tell you whether the payee
is who they claim to be.

## Input it accepts

- A `upi://pay?...` intent URL.
- A raw UPI QR payload (same query parameters, sometimes without the `upi://pay?` prefix).
- URL-encoded values (e.g. `%20` in `pn`/`tn`) — decode them.

## UPI parameters

| Param | Meaning |
|-------|---------|
| `pa` | Payee address (VPA / UPI ID). |
| `pn` | Payee name (as claimed by the link — not verified). |
| `am` | Amount. If absent or empty, the user enters it (editable). |
| `mam` | Minimum amount, if present. |
| `tn` | Transaction note / message. |
| `mc` | Merchant category code. |
| `tr` | Transaction reference ID. |
| `tid`| Transaction ID. |
| `cu` | Currency (e.g. INR). |
| `url`| Associated URL, if present. |

## Steps

1. **Strip and parse** the query string (handle a missing `upi://pay?` prefix). URL-decode
   each value.
2. **Map** each known parameter to plain English using the table above. List unknown
   parameters verbatim rather than dropping them.
3. **Write one summary sentence**: "You're about to pay <am> <cu> to <pn> (<pa>)" — adapt
   when the amount is editable or the name is missing.
4. **Emit flags** (see Rules & limits).

## Output format

```
## Payment summary
<one plain-language sentence>

## Details
| Field | Value |
| Payee VPA (pa) | ... |
| Payee name (pn) | ... |
| Amount (am) | ... (fixed / editable) |
| Note (tn) | ... |
| Merchant code (mc) | ... |
| Reference (tr) | ... |
| Currency (cu) | ... |

## Flags
- <flag> … (or omit)
```

End with: *Decoded the link; the payee's identity is not validated.*

## Rules & limits

- **Decodes the link; does not validate the payee's identity** or confirm the VPA is
  genuine. Always state this.
- Raise a flag when:
  - **Amount is missing or editable** (`am` absent/empty) — "amount is not fixed; you
    will set it / it could be changed."
  - **Payee name is missing** (`pn` absent) — "no payee name in the link."
  - The note or name contains urgency / mismatch cues worth a second look.
- No network calls.

## Example

`upi://pay?pa=merchant@oksbi&pn=Cafe%20Aonami&am=240.00&cu=INR&tn=Table%2012`
→ "You're about to pay 240.00 INR to Cafe Aonami (merchant@oksbi), note 'Table 12'."
Fixed amount, name present — no flags beyond the standing identity-not-validated note.

`upi://pay?pa=collect@okhdfc&cu=INR` → "You're about to pay collect@okhdfc — amount not
set and no payee name." Flags: editable amount, missing payee name.
