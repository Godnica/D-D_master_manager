# Project Rules & Guidelines

## 1. Component Structure
- **Strict Separation**: Every component must be split into three separate files:
  - `.ts` (Logic)
  - `.html` (Template)
  - `.scss` (Styles)
- **No Inline**: Do not use inline templates or inline styles in the `@Component` decorator.

## 2. Language & Comments
- **Code Comments**: All comments within the code (`.ts`, `.html`, `.scss`) must be written in **English**.
- **Communication**: Interaction with the user remains in **Italian**.

## 3. Project Architecture (D&D Assistant)
- **Goal**: App for Dungeon Masters to create adventures.
- **Data Model**:
  - **Adventures**: Collections of objects.
  - **Objects (Entities)**: Can be nested (e.g., Room -> NPC) or linked.
  - **Flexibility**: Models must support recursion/nesting.
- **Database**: Firebase Realtime Database.
- **User Context**: Data is scoped per user.

## 4. Tech Stack
- Angular 17+ (Standalone Components)
- Angular Material
- Firebase (Auth + Realtime Database)
- SCSS
