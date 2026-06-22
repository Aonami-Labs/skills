---
name: testdata-forge
description: >
  Generate realistic synthetic test data for any described schema — users, orders, events,
  products, transactions — as JSON or CSV, with referential consistency across related
  tables (foreign keys line up) and a seed for reproducible output. Synthetic data only;
  no real personal data. Use when the user wants fake / sample / mock / seed data, test
  fixtures, or to populate a schema for development or demos.
---

## What this does

Produces believable fake data that holds together: emails match names, order rows point
at real generated user IDs, timestamps are ordered, totals add up. Re-runnable via a
seed so a given request reproduces the same dataset.

## Input it accepts

A schema description in any form — a list of fields, a SQL `CREATE TABLE`, a JSON shape,
a TypeScript interface, or prose ("users with orders"). Optional: row counts per entity,
locale, a seed, and the output format (JSON or CSV).

## Steps

1. **Read the schema** — entities, fields, types, and relationships (which field
   references which entity's id). Ask nothing if it can be reasonably inferred; state any
   assumptions.
2. **Choose generators per field** — names, emails (derived from the name), phones,
   addresses, dates (ordered and plausible), enums, prices, booleans, ids.
3. **Generate parents first, then children** — generate users before orders, then point
   each order's `user_id` at a real generated user. Maintain referential integrity across
   all related tables.
4. **Keep values internally consistent** — `total` = sum of line items; `created_at` ≤
   `updated_at`; status values consistent with dates.
5. **Honour the seed** — same seed + same schema + same counts → identical output. State
   the seed used.
6. **Emit** JSON and/or CSV (one file/block per entity for CSV).

## Output format

```
## Schema: <entities and relationships> · seed <seed>
<assumptions, if any>

## <entity> (JSON)
```json
[ ... ]
```

## <entity> (CSV)
```csv
...
```

## Integrity check
<n> orders all reference existing users ✓ ; totals reconcile ✓
```

## Rules & limits

- **Synthetic only** — never real names, emails, card numbers, or identifiers. Use
  clearly fictitious values; mask anything sensitive-looking.
- **Referential integrity is mandatory** — no dangling foreign keys.
- Same seed + same inputs → identical output.
- No network calls.

## Example

"10 users, 30 orders, seed 7" → a users array and an orders array where every
`order.user_id` exists in users, each order's `total` equals its line-item sum, and
re-running with seed 7 yields byte-identical data.
