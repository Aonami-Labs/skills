---
name: csv-profiler
description: >
  Profile a CSV or tabular dataset — infer each column's type, count nulls / blanks /
  duplicates, compute ranges and distributions for numerics, top values for categoricals,
  and flag data-quality issues (mixed types in a column, outliers, inconsistent date or
  number formats, leading-zero loss, encoding artefacts, duplicate rows). Produces a
  column-by-column profile and a data-quality summary. Describes the data; it does not
  clean, transform, or modify it. Use when the user pastes or attaches a CSV / TSV, or
  asks to profile, QA, summarise, or sanity-check a dataset before using it.
---

## What this does

Gives you a fast, honest read on a tabular dataset: what each column actually contains,
where the data is dirty, and what would bite you downstream — before you load it into a
model, a database, or a chart. It reports; it never silently fixes.

## Input it accepts

- A pasted or attached **CSV / TSV** (with or without a header row).
- A fragment copied from a spreadsheet (tab-separated).
- Optional: the user can name the delimiter or say "no header" — otherwise infer both.

## Steps

1. **Parse** — detect the delimiter (`,` `;` `\t` `|`), detect whether row 1 is a header
   (non-numeric, unique, no repeats). Count total rows and columns. Note ragged rows
   (rows whose field count differs from the header) without dropping them.
2. **Type each column** — integer, decimal, currency, boolean, date/datetime, email, URL,
   categorical (low cardinality), or free text. If a column mixes types, report the mix
   and the dominant type rather than forcing one.
3. **Per-column stats:**
   - All columns: count, nulls/blanks (#, %), distinct count, % unique.
   - Numeric: min, max, mean, median, and obvious outliers (well outside the bulk).
   - Categorical: top 5 values with counts; flag if one value dominates (>90%).
   - Text: min/max/typical length; sample values.
   - Date: min/max date, detected format(s), and any rows that don't match.
4. **Data-quality flags** — duplicate rows, mixed-type columns, inconsistent date/number
   formats, leading-zero loss (e.g. zip/phone read as int), whitespace-only cells,
   encoding artefacts (`Ã©`, replacement chars), constant columns, fully-empty columns.
5. **Suggested fixes as notes** — list what you'd fix and how, but **do not apply** them.

## Output format

```
## Dataset
<rows> rows × <cols> columns · delimiter <x> · header: yes/no · <n> ragged rows

## Column profile
| Column | Type | Nulls | Distinct | Stats / Top values | Flags |

## Data-quality summary
- <issue> — <where / how many> (or "No issues detected")

## Suggested fixes (not applied)
- <column>: <what you'd do> — note, not performed
```

## Rules & limits

- **Describes; does not clean or modify.** Fixes are listed as suggestions only.
- **Never fabricate values** or impute. Report nulls as nulls.
- Flag, don't force: a mixed-type or ambiguous column is reported, not coerced.
- State sample-based caveats if the dataset is very large and you profiled a sample.
- No network calls.

## Example

A 1,200-row leads CSV → "1200 rows × 6 columns, comma-delimited, header: yes". The profile
shows `phone` typed as integer with leading zeros lost (flag), `signup_date` in mixed
`MM/DD/YYYY` and `YYYY-MM-DD` formats (flag), `country` 94% "US" (dominant-value flag),
and 18 duplicate rows. Suggested fixes: read `phone` as string; normalise `signup_date`
to ISO — both listed, neither applied.
