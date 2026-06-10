# Common tasks — frontend-slides

## Command safety

The repository trust level is **unknown** and the edit policy is **read-only**. Treat opensrc/global-cache source paths as read-only unless the user explicitly asks. For unknown or hostile repositories, do not run install/build/test/container/network/database/deploy/destructive commands unless the user explicitly asks.

## Understand the repository

1. Read `.agent/repos/frontend-slides/INDEX.md`.
2. Read the primary README if present: `README.md`, `bold-template-pack/README.md`, `plugins/frontend-slides/skills/frontend-slides/bold-template-pack/README.md`.
3. Read agent instructions if present: not found.
4. Skim docs and examples.
5. Use `MAP.md` to jump to the relevant package or source zone.

## Search for a feature

```bash
rg "<feature-or-symbol>" /Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/frontend-slides/main/bold-template-pack /Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/frontend-slides/main/plugins /Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/frontend-slides/main/scripts
```

Search docs first, examples second, public entrypoints third, and implementation last. If the term is ambiguous, search for exported symbols and example usage too.

## Commands discovered

No explicit commands were detected from supported manifests.

## Build

No explicit build command was detected. Check README, CI, and package-specific manifests before guessing.

## Test

No explicit test command was detected. Check README, CI, and package-specific manifests before guessing.

## Lint / typecheck

No explicit lint/typecheck command was detected.

## Run examples

No explicit example/run command was detected. Use `MAP.md` to inspect example directories.

## Compare docs vs implementation

1. Find the docs page or README section for the feature.
2. Find an example that uses it.
3. Find the exported symbol or public entrypoint.
4. Inspect implementation and tests.
5. Report mismatches explicitly.
