# 📋 Project Tasks

This file tracks the progress of the D&D Assistant project. The **Manager Agent** is responsible for updating this list.

## 🚀 Current Roadmap

| ID | Task | Status | Priority | Assigned |
|:---|:---|:---:|:---:|:---|




## ✅ Completed Tasks

| ID | Task | Completed Date | Agent |
|:---|:---|:---:|:---|
| TASK-000 | Initialize Gemini Guidelines and Tasking System | 2026-02-09 | Antigravity |
| TASK-011 | Refine Dashboard UI (Sidebar, Toolbar, Spacing, Shadows) | 2026-02-09 | Antigravity |
| TASK-012 | Relocate User Profile icon in Toolbar | 2026-02-09 | Antigravity |
| TASK-013 | Implement NPC (PNG) management with AI image generation and Ability templates | 2026-02-09 | Antigravity |
| TASK-001 | Refactor `SkillChecksComponent` to follow strict separation rule (extract template and styles) | 2026-02-09 | Antigravity |
| TASK-006 | Define `Achievement` interface and refactor `Badge` system (Store, UI, Models) | 2026-02-09 | Antigravity |
| TASK-007 | Update `Ability` interface to include `requiredAchievements` and `rewardedAchievements` | 2026-02-09 | Antigravity |
| TASK-008 | Integrate Achievements into Object interaction logic (Requirements check) | 2026-02-09 | Antigravity |
| TASK-009 | Define `BonusMalus` interface (`id`, `name`, `description`, `type: 'advantage' | 'disadvantage'`) | 2026-02-09 | Antigravity |
| TASK-010 | Integrate Bonus/Malus into Store and UI (Card & Dialog) | 2026-02-09 | Antigravity |
| TASK-014 | Add "Home" button to the sidebar navigation list | 2026-02-10 | Antigravity |
| TASK-015 | Restore "Back to Adventures" button at the bottom of the sidebar | 2026-02-10 | Antigravity |
| TASK-016 | Fix visual bugs: white bottom bar and horizontal sidebar scroll | 2026-02-10 | Antigravity |
| TASK-017 | Remove png card from adventure-dashboard | 2026-02-10 | Antigravity |
| TASK-018 | Remove GSAP sidebar-header animation from adventure dashboard | 2026-02-10 | Front-end Engineer |
| TASK-019 | Pin "Back to Adventures" button at the bottom of the sidebar | 2026-02-10 | Front-end Engineer |
| TASK-020 | Unify color theme across Home page and Adventures list to match dashboard | 2026-02-10 | Front-end Engineer |
| TASK-021 | Add entrance animations to sidebar nav items + footer (staggered, reduced-motion-safe), remove GSAP | 2026-02-10 | Codex |
| TASK-022 | Unify dashboard card styling: make Notes and Player Characters cards rounded like Achievements/Bonus-Malus | 2026-02-10 | Codex |
| TASK-023 | Enhance Abilities (Skill Checks): optional Bonus/Malus, outcome texts (success/failure/crit), keep-10 toggle, wider/better-structured modal, optional-field styling | 2026-02-10 | Codex |
| TASK-024 | Define PNG ability-assignment workflow and update contracts (`NPC.abilities` as `Ability_for[]` with backward compatibility for existing data) | 2026-02-20 | Codex |
| TASK-025 | Refactor PNG persistence pipeline (NgRx actions/reducer/effects + Firebase payload) to save and update embedded `Ability_for` state per NPC | 2026-02-20 | Codex |
| TASK-026 | Implement a dedicated "Import Abilities" modal for PNGs that loads abilities from DB/store in read-only mode (no inline editing) | 2026-02-20 | Codex |
| TASK-027 | Implement ability clone operation from `Ability` to `Ability_for` on PNG with initialization `tested: false` and no preselected result | 2026-02-20 | Codex |
| TASK-028 | Build PNG ability list UI (skill-check style) showing test status badge, detailed outcome cards, and tested/not-tested states | 2026-02-20 | Codex |
| TASK-029 | Implement outcome action buttons (Success/Failure/Crit Success/Crit Failure) shown only when corresponding award exists and only when ability is testable | 2026-02-20 | Codex |
| TASK-030 | Implement outcome commit logic: selecting an outcome sets `tested: true`, stores `result`, highlights selected award, and disables actions unless `ripetibile === true` | 2026-02-20 | Codex |
| TASK-031 | Add repeatable behavior: when `ripetibile === true`, allow re-test/reset flow without corrupting persisted award history and keep UI consistent | 2026-02-20 | Codex |
| TASK-032 | Extend PNG create/edit dialog to support ability import entrypoint and safe replacement/merge policies for already assigned abilities | 2026-02-20 | Codex |
| TASK-033 | Add tests for reducers/services/components covering import, outcome selection, repeatable behavior, and Firebase synchronization | 2026-02-20 | Codex |
| TASK-034 | Update project documentation and `DEVELOPMENT_HISTORY.md` with architecture decisions and completed PNG ability workflow milestones | 2026-02-20 | Codex |

---

## 🛠️ Instructions for Agents
1. Pick a `pending` task.
2. Update its status to `in-progress`.
3. Perform the work.
4. Once completed, update the status to `completed` and move it to the **Completed Tasks** section if applicable.
5. Provide a summary of changes in the PR/Commit.
