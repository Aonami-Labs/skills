---
name: text-to-table
description: >
  Turn messy pasted text — lists, receipts, sales leads, email signatures, citations,
  log lines, copied spreadsheet fragments — into a clean, typed table. Infers the columns
  and the type of each (text, number, date, currency, email, URL, boolean), and outputs
  both a Markdown table and CSV. Notes ambiguous or unparseable rows instead of guessing.
  Use when the user pastes unstructured or semi-structured text and wants it as a table,
  spreadsheet, or CSV.
---

## What this does

Takes any blob of human-pasted text and structures it into a typed table you can drop
into a spreadsheet. It infers columns from the content, types each column, and is honest
about rows it cannot confidently parse.

## Input it accepts

Any messy text: line-per-record lists, key:value blocks, receipts, leads, bibliographic
citations, log lines, or tab/comma fragments copied from a spreadsheet or PDF.

## Steps

1. **Detect record boundaries** — usually one record per line; sometimes a blank-line
   delimited block. Decide and state which.
2. **Infer columns** — find the repeating fields across records. Name them clearly. If
   records are uneven, pick the columns that recur and put leftovers in a `notes` column.
3. **Type each column** — text, integer, decimal, currency (keep the symbol/code), date
   (normalise to ISO `YYYY-MM-DD` where unambiguous), email, URL, boolean. State the type.
4. **Populate rows.** Trim whitespace; do not invent missing values — leave them empty.
5. **Flag ambiguity** — any row that does not fit the inferred schema goes in an
   "Ambiguous rows" list with the reason, rather than being force-fit.
6. **Output** a Markdown table and a fenced CSV block.

## Output format

```
## Table
| Col A (type) | Col B (type) | ... |
| ... |

## CSV
```csv
col_a,col_b,...
...
```

## Ambiguous rows
- "<raw row>" — <why it didn't fit> (or "None")
```

## Rules & limits

- **Never fabricate data** to fill a cell. Empty stays empty; unclear goes to Ambiguous.
- Normalise dates only when unambiguous; if `03/04/2026` could be either order, keep it
  raw and flag it.
- Preserve currency symbols and units rather than stripping them.
- No network calls.

## Example

Pasted: `John Doe john@acme.com +1 555 0100 / Jane Roe jane@globex.io` → a 3-column table
(name · email · phone), CSV alongside. A line like `??? notes here` with no parseable
fields lands in Ambiguous rows with the reason "no recognisable fields".
