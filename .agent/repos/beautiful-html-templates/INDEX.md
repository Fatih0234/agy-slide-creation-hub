# beautiful-html-templates — Agent index

## Summary

beautiful-html-templates: A library of reusable HTML slide templates designed so that any coding agent can pick the right one and produce a beautiful deck on the user's behalf, automatically. (from `README.md`; confidence: medium).

## Provenance

| Field | Value |
|---|---|
| Upstream | https://github.com/zarazhangrui/beautiful-html-templates |
| Local path | `/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/beautiful-html-templates/main` |
| Requested ref | `default` |
| Pinned commit | `not available` |
| Indexed at | 2026-06-10T21:55:57.983218+00:00 |
| Source mode | opensrc-cache |
| Edit policy | read-only |
| Trust level | unknown |
| Skill version | 1.0.0 |

## Start here

| Need | Start with | Confidence |
|---|---|---|
| Human overview / quickstart | `README.md` | high |
| Agent-specific rules | `AGENTS.md` | high |

## Agent rules

- Read this index before scanning `/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/beautiful-html-templates/main`.
- Treat `/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/beautiful-html-templates/main` as **read-only** unless the user explicitly says otherwise.
- If `/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/beautiful-html-templates/main` is an opensrc/global-cache path, treat it as read-only and do not modify cached source unless the user explicitly asks.
- For `unknown` or `hostile` repos, do not run install/build/test scripts without confirmation.
- Prefer docs and examples before implementation.
- If docs and implementation conflict, say so and cite both paths.
- Do not duplicate upstream docs into the navigation layer; route to them.

## Task routing

| User asks | Start here | Rule |
|---|---|---|
| "How do I use this library?" | `README.md`; then not found; then not found | prefer docs/examples before source |
| "How is this implemented?" | package/source zones in `MAP.md`; manifests: not found | follow public entrypoints inward |
| "How do I build/test it?" | `TASKS.md` command table | review risk before running |
| "Show me an example" | not found | prefer runnable examples |
| "Explain the API surface" | manifest exports and entrypoints: not found | verify against docs |
| "Debug an issue" | docs/examples first, then tests: not found | compare docs vs implementation |

## Known gaps / uncertainty

- No build/test/lint commands were detected from supported manifests.
- No package manifests were detected by the scanner.
