# changelog-writer — reference

Read this when classifying commits and choosing the version bump. Standards:
[Keep a Changelog 1.1.0](https://keepachangelog.com) and
[Semantic Versioning 2.0.0](https://semver.org).

## Conventional Commit type → changelog section

| Commit prefix | Changelog section | User-facing? |
|---|---|---|
| `feat:` | **Added** | yes |
| `fix:` | **Fixed** | yes |
| `perf:` | **Changed** (note the improvement) | yes |
| `refactor:` | usually dropped | only if behaviour changed |
| `revert:` | **Changed** or **Removed** | yes |
| `security:` / CVE wording | **Security** | yes |
| `deprecate:` / "deprecated" | **Deprecated** | yes |
| "remove" / "drop" | **Removed** | yes |
| `docs:` `test:` `chore:` `ci:` `build:` `style:` | **dropped** | no |
| `BREAKING CHANGE:` footer or `!` after type (`feat!:`) | keep in its section **and** force a major bump | yes |

If there is no prefix, infer from the verb: "add/introduce/support" → Added;
"fix/resolve/correct" → Fixed; "change/update/improve/rename" → Changed;
"remove/delete/drop" → Removed; "deprecate" → Deprecated; "patch a vuln / CVE" → Security.

## SemVer bump rules

Given the highest-impact change in the set:

| Highest-impact change present | Bump | Example |
|---|---|---|
| Any breaking change or a Removed entry | **major** | 1.4.2 → 2.0.0 |
| Any Added entry (new feature), no breaking | **minor** | 1.4.2 → 1.5.0 |
| Only Fixed / Security / internal-but-visible | **patch** | 1.4.2 → 1.4.3 |

Pre-1.0.0 caveat: many projects treat breaking changes as a **minor** bump while `0.x`.
If the current version is `0.y.z`, note this and offer both.

## Keep a Changelog structure

- Section order is fixed: **Added · Changed · Deprecated · Removed · Fixed · Security**.
- Omit empty sections.
- Entry heading: `## [<version>] - <YYYY-MM-DD>`.
- An `## [Unreleased]` section is valid when no version/date is given yet.
- Lines are bullet points, written for humans, newest version on top.
