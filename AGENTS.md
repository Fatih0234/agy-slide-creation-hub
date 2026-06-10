# AGENTS.md

## Workspace Context: Slide Creation Hub
This workspace is set up specifically for creating and managing HTML slide presentations in isolation per topic. 

### Core Components
- **Dashboard Interface**: [dashboard.html](file:///Volumes/T7/sandbox/agy-slide-creation-hub/dashboard.html) is a visual dashboard (running at `http://localhost:8000`) for template browsing, topic creation, and side-by-side editing.
- **Backend API & Asset Router**: [server.js](file:///Volumes/T7/sandbox/agy-slide-creation-hub/server.js) manages asset copying, directories scaffolding, and compilation requests.
- **The Compiler Engine**: [compiler.js](file:///Volumes/T7/sandbox/agy-slide-creation-hub/compiler.js) parses a simple `slides.md` outline inside each deck folder and injects values into target template layouts, outputting `index.html`.
- **Decks Directory**: `decks/<topic-slug>/` contains isolated decks, each containing `meta.json` (metadata), `slides.md` (editable slide source), and `index.html` (compiled presentation).

### Guidelines for Future Agents
1. **Follow the Structured Workflow (CRITICAL)**: Before creating or modifying any presentation, the agent MUST load and follow the stage-by-stage process defined in [skills/workflow-glue.md](file:///Volumes/T7/sandbox/agy-slide-creation-hub/skills/workflow-glue.md). You must not write content without a Discovery phase, and you must not compile slides without obtaining explicit outline approval.
2. **Never write HTML presentations from scratch**: If the user wants a new slide deck or edits, always use the slide hub system.
3. **Scaffold a Deck**: Call `POST /api/decks/create` (or mimic the backend file operations in `server.js` if running offline) to clone assets and initialize `slides.md` and `index.html`.
4. **Update Presentation Content**: Simply edit the text in `decks/<topic-slug>/slides.md`.
5. **Trigger Compilation**: Write the updated markdown, then run the compiler to output the updated `index.html` (or make a POST request to `/api/decks/<topic-slug>/slides`).
6. **Always provide absolute local paths** and link to the running dashboard `http://localhost:8000` so the user can preview their presentation.

## Indexed external sources

Before answering questions about indexed external sources, read the matching `.agent/repos/<name>/INDEX.md` navigation layer first.

- **beautiful-html-templates** — beautiful-html-templates: A library of reusable HTML slide templates designed so that any coding agent can pick the right one and produce a beautiful deck on the user's behalf, aut. Source: `/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/beautiful-html-templates/main`. Agent index: `.agent/repos/beautiful-html-templates/INDEX.md`
- **frontend-slides** — Frontend Slides: A coding-agent skill for creating stunning HTML presentations — from scratch or by converting PowerPoint files. It is packaged as a Claude Code plugin, and the cor. Source: `/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/frontend-slides/main`. Agent index: `.agent/repos/frontend-slides/INDEX.md`
