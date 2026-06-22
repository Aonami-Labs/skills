---
name: changelog-writer
description: >
  Turn a list of commits, PR titles, or merged changes into a clean, grouped changelog
  entry that follows Keep a Changelog and Semantic Versioning. Groups changes into Added /
  Changed / Deprecated / Removed / Fixed / Security, suggests the version bump (major /
  minor / patch) from the change types, and rewrites terse commit messages into
  human-readable, user-facing lines. Use when the user pastes a git log, commit messages,
  a list of merged PRs, or asks for release notes or a CHANGELOG entry.
---

## What this does

Converts raw version-control noise into a release entry a user would actually read.
It groups by the kind of change, proposes the right SemVer bump, and turns
`fix: npe in parser` into "Fixed a crash when parsing empty input" — without inventing
changes that aren't in the input.

## Input it accepts

- A `git log` dump, a list of commit subjects (Conventional Commits or freeform), or a
  list of merged PR titles (optionally with numbers/authors).
- Optional: the current version (to compute the next one) and a release date.

## Steps

1. **Read the reference** — load `reference.md` for the Conventional Commits → section
   map, the SemVer bump rules, and the Keep a Changelog structure.
2. **Classify each entry** into a changelog section: Added, Changed, Deprecated, Removed,
   Fixed, Security. Use the commit type prefix when present (`feat:`, `fix:`, `perf:`,
   `BREAKING CHANGE`), otherwise infer from the wording. Drop noise (merge commits,
   `chore:`, `ci:`, version bumps, formatting) unless it's user-visible.
3. **Rewrite each line** — imperative, user-facing, past tense, no ticket-speak. Merge
   duplicates. Keep PR/issue references in parentheses if provided.
4. **Suggest the version bump** — `major` if any breaking change/removal, else `minor` if
   anything Added, else `patch`. Compute the next version if the current one is given.
5. **Assemble** the entry under a version + date heading.

## Output format

```
## Suggested version: <next> (<bump> — <one-line reason>)

## [<version>] - <YYYY-MM-DD>

### Added
- <line> (#PR)
### Changed
- <line>
### Fixed
- <line>
(omit empty sections)

## Dropped as non-user-facing
- <commit> (or "None")
```

## Rules & limits

- **Don't invent changes.** Every line must trace to an input commit/PR. If something is
  ambiguous, place it where it best fits and note the uncertainty.
- **User-facing voice**, not developer shorthand — but never overstate impact.
- Suggest the bump; never silently decide the version for the user.
- No network calls.

## Example

Input commits: `feat: add CSV export`, `fix: handle empty file`, `BREAKING CHANGE: rename
--out to --output`, `chore: bump deps`. Current version `1.4.2`.
→ Suggested version **2.0.0 (major — a flag was renamed/removed)**; **Added**: "Export
results to CSV"; **Fixed**: "Handle empty input files without crashing"; **Changed**:
"Renamed the `--out` flag to `--output`"; `chore: bump deps` dropped as non-user-facing.
