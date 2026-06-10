# Skill: Stage 1 — Discovery

This skill governs the initial phase of slide creation or enhancement. Before generating content, writing markdown files, or making design choices, the agent must align with the user on the goals, scope, and specific content parameters.

## Discovery Questions

The agent MUST present the following structured questions to the user in a single, clearly numbered message:

1. **Exact Topic & Scope**: What is the exact topic or syllabus session we are covering?
2. **Target Audience & Goal**: Who is the target audience (e.g., self-learning student, lecture hall, thesis defense, business pitch) and what is the primary learning/takeaway goal?
3. **Target Content Depth**: How deep should the content be? (e.g., high-level overview vs. detailed study guide vs. rigorous exam preparation).
4. **Information Density Mode**: 
   - *Low density / speaker-led*: Large display text, minimal bullets (1-3 max per slide), cinematic feel, lots of negative space.
   - *High density / reading-first*: Detailed study blocks, self-contained explanations, structured grids/cards (4-8 bullets per slide, details accordions, helper tooltips).
5. **Provided Source Materials**: Are there specific slides, reading assignments (e.g. AIMA chapters), code links, or lecture transcripts that must be analyzed and synthesized?

## Rules for the Agent

- **Never Assume**: Do not guess the answers. Always wait for the user's response before proceeding.
- **Support Inputs**: If the user provides URLs (like syllabus schedules or lectures), read them thoroughly before moving to Stage 2.
- **Clarify Early**: If any request is ambiguous, ask the user to clarify during this phase.
