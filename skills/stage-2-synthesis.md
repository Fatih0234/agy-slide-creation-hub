# Skill: Stage 2 — Content Synthesis & Outline

This skill governs the second phase of slide creation. Once discovery answers are received, the agent must perform research, build a robust knowledge base, and plan a slide-by-slide structure.

## Workflow Instructions

### 1. Research & Synthesis
- Read and analyze all provided readings, lecture notes, and syllabus specifications.
- Do web searches or repository reviews to ensure technical terms, equations, and complexities are correct.
- **Write the Knowledge Base**: Compile a detailed synthesized summary document and save it as `decks/<topic-slug>/notes.md` in the deck directory. This file must be a comprehensive study reference containing the raw formulas, definitions, and takeaways so the knowledge is preserved.

### 2. Formulate Slide-by-Slide Outline
Create a structured list of slides. For each slide, define:
- **Slide Title / Subtitle**
- **Core Layout Choice** (e.g. cover, 3-pillar card, process-timeline, horizontal chart)
- **Key Takeaway**: The single most important concept the user must learn from this slide.
- **Main Points**: Drafted bullet points or card titles.
- **Takeaway Explanation/Details**: A detailed description that will be available via interactive HTML widgets (like tooltips or details dropdowns).

### 3. Obtain Outline Approval
- Present the planned slide-by-slide outline to the user in a readable markdown table or list.
- **STOP and wait for the user's explicit approval or feedback** before creating or updating the actual presentation slides (`slides.md` and `index.html`).
