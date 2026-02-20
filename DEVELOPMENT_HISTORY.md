# 📜 Development History: D&D Assistant

This document tracks the long-term development of the project. It complements the task system in `.context/tasks.md` by providing a permanent record of architectural changes and completed milestones.

---

### 2026-02-09
- **Task IDs**: `TASK-000`, `TASK-011`, `TASK-012`, `TASK-013`, `TASK-001`, `TASK-006`, `TASK-007`, `TASK-008`, `TASK-009`, `TASK-010`
- **Summary**: 
    - Initialized the Gemini guidelines and tasking system for coordinated multi-agent development.
    - Major UI overhaul of the Master Dashboard: implemented a modern sidebar, enhanced toolbar with user profile integration, and optimized layout with premium shadows and spacing.
    - Implemented the NPC management system (`NpcsCardComponent`) supporting AI image generation and Ability templates.
    - Decoupled `SkillChecksComponent` by extracting inline templates and styles.
    - Executed a global refactor from the "Badge" system to an "Achievement" system, including NgRx store, models, and UI cards.
    - Successfully integrated dynamic "Bonus/Malus" (Advantage/Disadvantage) effects into the state management and dashboard interface.

---

### 2026-02-10
- **Task IDs**: Documentary Update, `TASK-014`, `TASK-015`, `TASK-016`, `TASK-017`
- **Summary**: 
    - Established a formal "Development History" procedure in `gemini.md`.
    - Created `DEVELOPMENT_HISTORY.md` to serve as the project's permanent progress log.
    - Provided guidance on classifying and renaming AI agents within the Antigravity UI.
    - Re-organized the roadmap: addressed navigation gaps by adding a "Home" button and restoring the "Back to Adventures" footer.
    - Fixed critical visual regressions: eliminated horizontal scrolling in the sidebar (by fixing `box-sizing` in the header) and removed the white bottom bar artifact (by ensuring `100vh` height on the container).
    - Simplified the dashboard overview by removing the redundant NPC (PNG) card as per the new front-end strategy.

- **Task IDs**: `TASK-018`, `TASK-019`, `TASK-020`
- **Summary**:
    - Removed the GSAP entrance animation from the sidebar header (`#logo` ViewChild and timeline) to eliminate the `nativeElement undefined` console error and simplify lifecycle management.
    - Pinned the "Torna alle Avventure" button to the bottom of the sidebar using `::ng-deep .mat-drawer-inner-container` with `display: flex; flex-direction: column` so that `mat-nav-list` with `flex: 1` pushes the footer down.
    - Unified the color theme across all application pages to match the dashboard palette:
        - `app.component.scss`: dark `#1a1a1f` toolbar with `#ef4444` accent icon glow.
        - `home.component.scss`: hero section gradient updated from blue to dark/red, CTA button now uses red gradient, feature card icons use red accent, footer section uses dark background.
        - `adventures.component.scss`: page background set to `#f4f7f6`, "Nuova Avventura" button uses red gradient, card hover effects enhanced, difficulty badge colors aligned.

- **Task IDs**: `TASK-021`
- **Summary**:
    - Added staggered entrance animations for sidebar navigation items and the footer button using Angular animations (no GSAP).
    - Disabled sidebar and welcome-message animations when `prefers-reduced-motion: reduce` is enabled.
    - Removed the GSAP dependency and updated Angular production build settings to avoid external font inlining in restricted network environments.

- **Task IDs**: `TASK-022`
- **Summary**:
    - Unified dashboard card styling by making the Notes and Player Characters cards match the rounded look of Achievements and Bonus/Malus (consistent border-radius, shadow, and paddings).

- **Task IDs**: `TASK-023`
- **Summary**:
    - Extended the Abilities (Skill Checks) data model and dialog to support optional Bonus/Malus selection, outcome texts (success/failure/critical success/critical failure), and "keep 10" / repeatable toggles.
    - Improved the Skill Check modal layout (wider dialog, clearer field grouping) and applied distinct styling for optional fields/sections.

---

### 2026-02-20
- **Task IDs**: `TASK-024`, `TASK-025`, `TASK-026`, `TASK-027`, `TASK-028`, `TASK-029`, `TASK-030`, `TASK-031`, `TASK-032`, `TASK-033`, `TASK-034`
- **Summary**:
    - Implemented a complete PNG abilities workflow based on cloned ability templates (`Ability` -> `Ability_for`) with backward compatibility for legacy persisted NPC data.
    - Added normalization utilities to guarantee that every NPC embedded ability includes `tested` state and valid `result` values before rendering and persistence.
    - Created a dedicated read-only import dialog for abilities, with selectable entries and full outcome visualization, to prevent inline edits of source templates.
    - Introduced a new routed PNG section (`/adventures/:id/png`) with NPC CRUD, per-NPC ability import (merge/replace), and Skill Check-like UI for embedded abilities.
    - Added runtime outcome actions for NPC abilities (`successo`, `fallimento`, `successoCritico`, `fallimentoCritico`) shown only when configured and only while test interaction is allowed.
    - Implemented outcome commit and status logic: selecting an outcome marks the ability as tested, stores selected result, highlights it in UI, and locks controls unless `ripetibile` is enabled.
    - Added repeatable reset flow for retriable abilities (`ripetibile`) so outcomes can be cleared and re-tested without data corruption.
    - Extended PNG create/edit dialog to support ability import entry points and safe assignment policies (merge without overwriting vs replace).
    - Added unit coverage for normalization, cloning, and merge/replace behaviors in `npc-abilities.utils.spec.ts`.
