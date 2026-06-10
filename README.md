# Slide Creation Hub

A premium, isolated, local web platform for creating, compiling, and managing template-driven HTML presentation slide decks. 

This platform allows you to create presentations in isolation per topic using 34 beautiful templates from `beautiful-html-templates`, featuring a side-by-side Markdown editor with hot-reloading 16:9 previews and native support for rich interactive slide components.

---

## Key Features

* **34 Premium Templates**: Integrated catalog browsing with cover-slide screenshot previews.
* **Markdown-to-HTML Compilation Engine**: Parses a lightweight slide outline (`slides.md`) and compiles it into a standalone interactive HTML deck (`index.html`) using Cheerio DOM manipulation.
* **Class Word-Boundary Clash Resolution**: Features advanced prefix matching and descendant filters to safely map markdown parameters into complex, nested template layout grids.
* **Unified Interactive Disclosures**: Automatically injects global CSS variables and styling rules for HTML `<details>` and summary cards, enabling deep explanations of formulas and concepts on slides without cluttering the fixed 16:9 viewport canvas.
* **Local Web Dashboard SPA**: Features a responsive dark-themed workspace with a split-screen layout (code editor on the left, live scaled presentation preview on the right).
* **Mandatory Planning & Synthesis Skills**: Employs a stage-by-stage agent prompt workflow (Discovery $\to$ Synthesis $\to$ Layout) to ensure slide content is detailed and well-preplanned.

---

## Project Architecture

```
agy-slide-creation-hub/
├── .agent/                  # Repository navigation layers and cached indices
├── decks/                   # Isolated presentations organized by topicslug/
│   └── <topic-slug>/
│       ├── meta.json        # Presentation metadata (template, created time)
│       ├── notes.md         # Detailed synthesized research notes
│       ├── slides.md        # Editable markdown slide outline
│       └── index.html       # Compiled interactive presentation
├── skills/                  # Systematic stage-by-stage planning skills
│   ├── stage-1-discovery.md # Topic scoping and user alignment questions
│   ├── stage-2-synthesis.md # Research compilation and outline guidelines
│   ├── stage-3-layout.md    # Mapping selectors and interactive design
│   └── workflow-glue.md     # Sequence orchestrator and check-gates
├── AGENTS.md                # Context rules and workflow commands for future agents
├── compiler.js              # Cheerio-based compilation and rendering script
├── server.js                # Express dev server, asset router, and APIs
├── dashboard.html           # SPA web editor dashboard interface
├── package.json             # NPM dependencies (express, cheerio, marked)
└── README.md                # Platform documentation
```

---

## Getting Started

### 1. Install Dependencies
Run npm install in the project directory:
```bash
npm install
```

### 2. Start the Server
Start the local server (running on port `8000` by default):
```bash
npm start
```

### 3. Open the Dashboard
Open your browser and navigate to:
> **Local Dashboard Link**: [http://localhost:8000](http://localhost:8000)

---

## Workflow & Guidelines

When using an agent to edit or create slides, the agent is directed by [AGENTS.md](file:///Volumes/T7/sandbox/agy-slide-creation-hub/AGENTS.md) to follow the stage-by-stage process:

1. **Stage 1: Discovery** — Align on exact topic, target audience, content depth, and density mode before writing.
2. **Stage 2: Synthesis** — Research the material, compile a robust knowledge reference document in `decks/<topic-slug>/notes.md`, and get explicit user approval on the slide outline.
3. **Stage 3: Layout & Interactive Design** — Translate approved slide outlines to `slides.md` using details disclosures (`<details>/<summary>`) and helper buttons for maximum educational value.
