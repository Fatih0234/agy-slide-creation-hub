# Skill: Stage 3 — Layout & Interactive HTML Design

This skill governs the final stage of slide compilation. Once the user approves the outline, the agent selects appropriate layouts, maps content to selectors, and implements interactive detail disclosure elements.

## Design Guidelines

### 1. Template Layout Selection
- Choose slide layouts from the 34 templates in `beautiful-html-templates` that match the semantic intent of the outline (e.g. cards for structural categories, steps for processes, node flows for paths).
- Align key prefixes correctly to avoid container clashes:
  - Use `row1_...` to match `.chart-row` items (instead of matching the parent container `.chart-container`).
  - Use `node1_...` to match `.diagram-node` bubbles (instead of matching parent `.diagram-container`).
  - Use `step1_...` to match `.timeline-step` items.

### 2. High-Density Interactive Widgets
To deliver deep details (like explaining big-O notations: `O(b*m)` or cycle detection in tree vs. graph search) without cluttering the slide canvas or causing viewport overflow:
- **Details & Summary Disclosure**: Use standard HTML `<details>` and `<summary>` tags inside the slide description or card body.
  - *Example*:
    ```html
    BFS Space Complexity: O(b^d)
    <details>
      <summary>Why is space high?</summary>
      <p>BFS keeps the entire frontier in memory. At depth d, the frontier contains O(b^d) nodes. If memory is exhausted, the search fails.</p>
    </details>
    ```
- **Information Tooltips/Buttons**: Use inline HTML buttons or tooltip classes if supported, allowing hover reveals for supplementary explanations.

### 3. Compilation & Strict Validation
- Compile the slides by making a POST request to `/api/decks/:slug/slides` (or using the local NodeJS compiler invocation).
- Verify the slide deck renders correctly in the browser.
- **Ensure Stage Invariants**:
  - The viewport wrapper is preserved.
  - Slide stages stay scaled to a fixed 16:9 canvas.
  - No text overflows its container card.
  - Interactive elements function smoothly.
