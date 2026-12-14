# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start        # Dev server at http://localhost:4200
npm run build    # Production build → dist/angular-material-app/
npm test         # Run Jasmine/Karma tests
npm run watch    # Dev build with watch mode
```

## Project Rules (from PROJECT_RULES.md)

- **Component structure**: Every component must be split into separate `.ts`, `.html`, `.scss` files — no inline templates or styles in `@Component`.
- **Language**: Code comments in English; user-facing text and communication with the user in Italian.
- **Data model**: Supports nested/recursive entities (e.g., Room → NPC → Ability).

## Architecture

Angular 17 standalone components app for Dungeon Masters to create and manage D&D adventures. Stack: Angular Material, Firebase (Auth + Realtime Database), NgRx, SCSS.

### Routing

```
/               → Home (login page)
/adventures     → List of adventures (auth-guarded)
/adventures/:id → Adventure Dashboard (auth-guarded)
  ├── stanze    → Rooms section
  ├── png       → NPCs section
  ├── items     → Items section
  └── prove     → Skill Checks section
```

### State Management (NgRx)

All adventure data flows through NgRx in [src/app/store/adventure/](src/app/store/adventure/). Components dispatch actions → effects call Firebase services → reducers update state → selectors provide data to components. Never call Firebase services directly from components.

### Data Model

The core hierarchy: **Adventure** → **Room** → **NPC / Item** → **Ability (Skill Check)**

Key interfaces in [src/app/interfaces/](src/app/interfaces/):
- `Ability` — skill check with D&D 5e mechanics: characteristic (one of 6), skill (one of 14), difficulty class (CD), 4 outcome texts, awards per outcome, optional bonus/malus, achievements required
- `Room` — location with connections, embedded NPCs, items, abilities
- `Pgs` — player character with level, achievements, room assignment
- `BonusMalus` — advantage/disadvantage modifier tracking
- `Award` — outcome rewards linked to ability results

D&D constants (characteristics, skills, color map) live in [src/app/constants/characteristics.ts](src/app/constants/characteristics.ts).

### Services

- [auth.service.ts](src/app/services/auth.service.ts) — Firebase Google OAuth; exposes `user$` Observable
- [adventure.service.ts](src/app/services/adventure.service.ts) — Firebase Realtime Database CRUD, data scoped per user
- [user-db.service.ts](src/app/services/user-db.service.ts) — User data persistence
- [ability-db.service.ts](src/app/services/ability-db.service.ts) — Ability management

### Firebase Setup

Firebase credentials go in `src/environments/environment.ts`, which is git-ignored: copy [src/environments/environment.example.ts](src/environments/environment.example.ts) and fill it in. Never commit the real config. See `README.md` for the Firebase console steps (Google Sign-In, Realtime Database, security rules).
