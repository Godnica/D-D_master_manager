# 🤖 Gemini Agent System: D&D Assistant Manager

Welcome to the **D&D Assistant** agent ecosystem. This file serves as the primary guideline for all AI agents working on this project.

## 🌟 Project Overview
**D&D Assistant** is a web application designed for Dungeon Masters (DMs) to streamline adventure creation and management.

- **Objective**: Provide a flexible tool for building complex, nested adventure structures (Rooms, NPCs, Items, etc.).
- **Core Architecture**:
  - **Dynamic Entities**: Objects can contain other objects (recursive/nested structure).
  - **State Management**: Uses NgRx for predictable state across the dashboard.
  - **Backend**: Firebase Realtime Database for persistence and Google Auth for user isolation.
  - **UI**: Modern, premium design using Angular Material 17.

## 🛠️ Tech Stack
- **Framework**: Angular 17 (Standalone Components)
- **Styling**: SCSS (following BEM or Material guidelines)
- **State**: NgRx
- **Backend**: Firebase (Auth, Database)
- **Rules**: Strict separation of `.ts`, `.html`, and `.scss` files. No inline code.

## 📋 Tasking System
To ensure coordinated development, this project uses a centralized tasking system managed by the **Manager Agent**.

### How it works:
1.  **Task Source**: All actionable tasks are defined in `.context/tasks.md`.
2.  **Manager Role**: Only the Manager Agent (or the User) should modify the task status or add new high-level tasks.
3.  **Agent Workflow**:
    - Read `.context/tasks.md` to identify the next `pending` task.
    - Update the task status to `in-progress` when starting.
    - Document progress within the task entry.
    - Mark as `completed` and provide a summary upon finishing.

### Task Structure in `.context/tasks.md`:
Each task should follow this format:
- **ID**: `TASK-XXX`
- **Agent**: (Optional) Specific agent assigned to the task.
- **Description**: Detailed explanation of the requirement.
- **Status**: `backlog` | `pending` | `in-progress` | `completed` | `blocked`
- **Priority**: `Low` | `Medium` | `High` | `Critical`

## 🚦 Guidelines for Agents
- **English Only**: All code comments and documentation MUST be in English.
- **Visual Excellence**: When creating UI, prioritize premium aesthetics. Avoid generic layouts.
- **Test Before Completion**: Ensure the application builds and the feature works as expected.
- **Atomic Commits**: If a workflow for commits is available, use it to document changes.

---
*Managed by Antigravity AI*
