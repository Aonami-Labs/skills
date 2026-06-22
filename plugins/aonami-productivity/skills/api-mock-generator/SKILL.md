---
name: api-mock-generator
description: >
  Generate realistic mock API responses from an endpoint description, an OpenAPI/JSON
  Schema fragment, or an example shape — the success payload plus the error and edge
  states (4xx/5xx bodies, empty results, paginated pages), with internally consistent
  field values and a seed for reproducibility. Produces response JSON, suggested status
  codes, and headers. Synthetic data only; it does not call the real API. Use when the
  user wants mock / fake / sample API responses, fixtures for an endpoint, or example JSON
  for a described API.
---

## What this does

Produces the response envelopes a frontend or test suite needs to build against an
endpoint before the backend exists — the happy path *and* the states people forget:
empty, paginated, unauthorized, validation error, server error. Values are consistent
(IDs referenced in one object exist; totals add up) and reproducible via a seed.

This is about **endpoint responses** (status codes, error bodies, pagination wrappers,
headers). For bulk relational rows of a data model, use `testdata-forge` instead.

## Input it accepts

- An **endpoint description** ("GET /users/:id returns a user with orders"), an
  **OpenAPI / JSON Schema fragment**, or an **example response** to mimic.
- Optional: which states to include, page size, locale, and a **seed**.

## Steps

1. **Infer the response shape** — fields and types from the schema/example/description.
   Note the resource and whether it's a collection (paginated) or a single object.
2. **Generate the success body** — realistic, type-correct values; consistent references
   (a nested `user_id` matches the `id` present); plausible timestamps and enums.
3. **Generate the edge/error states** as separate responses, each with a status code:
   - `200/201` success · `200` **empty** (empty array / `data: []`)
   - paginated: page 1 and a later page with a `meta`/`links` wrapper
   - `400` validation error · `401/403` auth · `404` not found · `500` server error
   Use a believable error body shape (`{ error: { code, message, fields? } }`).
4. **Suggest headers** — `Content-Type`, `ETag`/`Cache-Control` if relevant, pagination
   headers or `Link` if paginated.
5. **Honour the seed** — same seed + same shape → identical output.

## Output format

```
## Endpoint
<METHOD> <path> · seed <seed>

## 200 OK — success
```json
{ ... }
```
Headers: <key: value>

## 200 OK — empty
```json
{ "data": [] }
```

## 400 / 401 / 404 / 500 — <state>
```json
{ "error": { "code": "...", "message": "..." } }
```
(repeat per state requested)
```

## Rules & limits

- **Synthetic only** — never real user data, real keys, or real tokens. Fictitious values.
- **Does not call the API** — it fabricates responses, it does not fetch them.
- Internally consistent: referenced IDs exist; pagination `total` matches the data.
- Same seed + same shape → identical output.
- No network calls.

## Example

"GET /api/orders, paginated, seed 3" → a `200` page-1 body with 10 orders and a `meta`
block (`page:1, per_page:10, total:42`), a `200` empty body, a `401` unauthorized error,
and a `500` server error — each with a status code and suggested headers, reproducible
under seed 3.
