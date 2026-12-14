# D&D Assistant

A web app for Dungeon Masters to build their adventures. Dedicated tools generate and organise treasures, non-player characters, rooms, dungeons and encounters, and keep them together in one adventure dashboard that is ready to use at the table.

> The interface is in Italian; code, comments and documentation are in English.

## Features

- **Adventures**: each Dungeon Master signs in with Google and keeps their own list of adventures, stored per user.
- **Adventure dashboard**: one place for everything in the adventure, with sections for:
  - **Rooms** (*Stanze*): locations with their connections and the NPCs, items and skill checks they contain; rooms can be grouped into dungeons.
  - **NPCs** (*PNG*): non-player characters with a portrait, a description, the room they are in and abilities imported from the adventure's skill checks.
  - **Items**: objects and traps, each with its own skill checks.
  - **Skill checks** (*Prove*): D&D 5e checks with characteristic, skill and difficulty class, outcome texts for success, failure and critical results, rewards per outcome and optional bonus/malus.
  - **Treasures** (*Tesori*): loot rolled with dice on treasure tables (coins, magic items, other valuables) and saved with the adventure.
  - **Encounters** (*Incontri*): monsters with challenge rating and XP, and the treasure they guard.
- **Table state**: player characters, achievements, bonus/malus (advantage and disadvantage) and session notes tracked on the dashboard.
- **Nested data model**: entities can contain other entities (Adventure → Room → NPC / Item → Skill check).

## Tech stack

- **Angular 17**: standalone components, lazy-loaded dashboard sections
- **Angular Material**: UI components
- **NgRx**: store, effects and selectors for all adventure data
- **Firebase**: Google sign-in (Authentication) and Realtime Database
- **SCSS**

## Architecture

```
src/app/
├── pages/            # Home (login), adventure list, adventure dashboard and its sections
├── components/       # Cards, forms and dialogs used across the dashboard
├── store/adventure/  # NgRx actions, reducer, effects and selectors
├── services/         # Firebase access (auth, adventures, users, abilities, treasures)
├── interfaces/       # Data model (Room, NPC, Item, Ability, Pgs, Award, ...)
├── constants/        # D&D rules data: characteristics, skills, XP, treasure tables
└── guards/           # Auth guard for the private routes
```

Components dispatch actions, effects call the Firebase services, reducers update the state and selectors feed the components. Components never call Firebase directly.

Data is stored per user in the Realtime Database under `users/{uid}`, `adventures/{uid}/{adventureId}` and `adventure_loot/{uid}/{adventureId}`.

## Getting started

### 1. Install

```bash
npm install
```

### 2. Create a Firebase project

In the [Firebase console](https://console.firebase.google.com/):

1. Create a project and register a **Web app** in it.
2. **Authentication** → Sign-in method → enable **Google**.
3. **Realtime Database** → create a database and set rules so that each user can only read and write their own data:

   ```json
   {
     "rules": {
       "users":          { "$uid": { ".read": "auth != null && auth.uid === $uid", ".write": "auth != null && auth.uid === $uid" } },
       "adventures":     { "$uid": { ".read": "auth != null && auth.uid === $uid", ".write": "auth != null && auth.uid === $uid" } },
       "adventure_loot": { "$uid": { ".read": "auth != null && auth.uid === $uid", ".write": "auth != null && auth.uid === $uid" } }
     }
   }
   ```

### 3. Add your config

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
```

Fill `environment.ts` with your web app's config (Project settings → Your apps). The file is git-ignored.

### 4. Run

```bash
npm start        # dev server at http://localhost:4200
npm run build    # production build in dist/
npm test         # unit tests (Jasmine/Karma)
```

## How it is built

The project is developed with AI coding agents working from a shared task system:

- [`.context/tasks.md`](.context/tasks.md): roadmap and completed tasks, each with an ID and the agent that did it
- [`DEVELOPMENT_HISTORY.md`](DEVELOPMENT_HISTORY.md): log of the architectural changes and milestones
- [`PROJECT_RULES.md`](PROJECT_RULES.md), [`CLAUDE.md`](CLAUDE.md), [`gemini.md`](gemini.md): rules and guidance the agents follow
