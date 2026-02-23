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
| TASK-035 | Extract PNG embedded ability panel UI (currently in `npcs-section.component.html`) into a reusable standalone component with separate template/styles | 2026-02-23 | Codex |
| TASK-036 | Enable editing of imported PNG ability copies from the new reusable component, preserving local `tested/result` state and without mutating the source ability template | 2026-02-23 | Codex |
| TASK-037 | Update `DEVELOPMENT_HISTORY.md` and task registry for the PNG ability component extraction + local-edit workflow | 2026-02-23 | Codex |
| TASK-038 | Define `Items` entity/model and extend adventure state/Firebase sync pipeline with item collections and embedded ability copies | 2026-02-23 | Codex |
| TASK-039 | Add `Items` navigation + routed section with CRUD, local image support, trap flag, ability import, and editable copied abilities (same pattern as PNG) | 2026-02-23 | Codex |
| TASK-040 | Extend shared dialogs/components to support item creation/editing (including copied ability editing) without mutating source ability templates | 2026-02-23 | Codex |
| TASK-041 | Update `DEVELOPMENT_HISTORY.md` and task registry for the new `Items` section rollout | 2026-02-23 | Codex |
| TASK-042 | Define `Room`/`Dungeon` persistence in adventure state and Firebase (store actions/reducer/selectors/effects + model integration) | 2026-02-23 | Codex |
| TASK-043 | Implement `Rooms` routed section with CRUD and room-local copied abilities using `app-npc-ability-panel` (import/edit copy/test outcomes) | 2026-02-23 | Codex |
| TASK-044 | Implement room imports/associations for NPCs and PGs with unique room assignment rules (`roomId` sync, removal from previous rooms, no in-room editing of NPC refs) | 2026-02-23 | Codex |
| TASK-045 | Implement room item imports as editable local copies (including editing copied item and copied item abilities) | 2026-02-23 | Codex |
| TASK-046 | Implement room connections + dungeon workflow (drag & drop overlap detection, dungeon create modal, add room to existing dungeon, room connections updates) | 2026-02-23 | Codex |
| TASK-047 | Update Home PG panel to display the room name for each PG using room associations | 2026-02-23 | Codex |
| TASK-048 | Update `DEVELOPMENT_HISTORY.md` and tasks registry for the Rooms/Dungeons release | 2026-02-23 | Codex |

---

## 🛠️ Instructions for Agents
1. Pick a `pending` task.
2. Update its status to `in-progress`.
3. Perform the work.
4. Once completed, update the status to `completed` and move it to the **Completed Tasks** section if applicable.
5. Provide a summary of changes in the PR/Commit.
