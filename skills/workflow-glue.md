# Skill: Presentation Creation Orchestrator (Workflow Glue)

This is the main orchestrator for creating or updating slide decks in this workspace. All agents MUST load and run this workflow sequentially when executing a presentation task.

```mermaid
graph TD
    A[Stage 1: Discovery] -->|Ask Questions| B(Wait for User Input)
    B --> C[Stage 2: Synthesis & Outline]
    C -->|Draft notes.md & Outline| D(Wait for Outline Approval)
    D --> E[Stage 3: Layout & Interactive Design]
    E -->|Write slides.md & Compile| F(Verify & Present Link)
```

---

## Workflow Steps

### Step 1: Stage 1 — Discovery
- **Action**: Load `skills/stage-1-discovery.md`.
- **Output**: Ask the user all five discovery questions.
- **Rule**: Do not perform any research or draft slides yet. STOP and wait for the user's answers.

### Step 2: Stage 2 — Content Synthesis
- **Action**: Once answers are received, load `skills/stage-2-synthesis.md`.
- **Output**: 
  - Research the material and write a detailed reference guide to `decks/<topic-slug>/notes.md`.
  - Design a slide-by-slide outline detailing the layouts and takeaways.
- **Rule**: Present the outline clearly to the user. STOP and wait for their explicit approval or design feedback.

### Step 3: Stage 3 — Layout & Interactive Design
- **Action**: Once the outline is approved, load `skills/stage-3-layout.md`.
- **Output**: 
  - Translate the approved outline into `slides.md` inside the deck folder.
  - Implement `<details>` dropdown disclosure elements and descriptive tooltips/accents for high content value.
  - Re-compile the slide deck to generate `index.html`.
- **Rule**: Open the page, verify responsiveness and interactions, and share the local presentation preview link.
