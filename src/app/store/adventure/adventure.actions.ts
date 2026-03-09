import { createAction, props } from '@ngrx/store';
import { Achievement } from '../../interfaces/achievement';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { NPC } from '../../interfaces/npc';
import { Notes } from '../../interfaces/notes';
import { Pgs } from '../../interfaces/pgs';
import { Ability } from '../../interfaces/abilities';
import { AdventureItem } from '../../interfaces/item';
import { Dungeon, Room } from '../../interfaces/rooms';
import { TreasureCumulo } from '../../interfaces/teasures';
import { Encounter } from '../../interfaces/encounters';

export const loadAdventureEnvironment = createAction(
    '[Adventure] Load Environment',
    props<{ adventureId: string }>()
);

export const loadAdventureEnvironmentSuccess = createAction(
    '[Adventure] Load Environment Success',
    props<{ achievements: Achievement[], bonusMalus: BonusMalus[], npcs: NPC[], items: AdventureItem[], rooms: Room[], dungeons: Dungeon[], notes: Notes[], pgs: Pgs[], abilities: Ability[], treasures: TreasureCumulo[], encounters: Encounter[] }>()
);

export const updateAchievements = createAction(
    '[Adventure] Update Achievements',
    props<{ achievements: Achievement[] }>()
);

export const updateNpcs = createAction(
    '[Adventure] Update NPCS',
    props<{ npcs: NPC[] }>()
);

export const updateItems = createAction(
    '[Adventure] Update Items',
    props<{ items: AdventureItem[] }>()
);

export const updateRooms = createAction(
    '[Adventure] Update Rooms',
    props<{ rooms: Room[] }>()
);

export const updateDungeons = createAction(
    '[Adventure] Update Dungeons',
    props<{ dungeons: Dungeon[] }>()
);

export const updateBonusMalus = createAction(
    '[Adventure] Update Bonus Malus',
    props<{ bonusMalus: BonusMalus[] }>()
);

export const updateNotes = createAction(
    '[Adventure] Update Notes',
    props<{ notes: Notes[] }>()
);

export const updatePgs = createAction(
    '[Adventure] Update Pgs',
    props<{ pgs: Pgs[] }>()
);

export const updateAbilities = createAction(
    '[Adventure] Update Abilities',
    props<{ abilities: Ability[] }>()
);

export const updateTreasures = createAction(
    '[Adventure] Update Treasures',
    props<{ treasures: TreasureCumulo[] }>()
);

export const updateEncounters = createAction(
    '[Adventure] Update Encounters',
    props<{ encounters: Encounter[] }>()
);

export const syncWithFirebase = createAction(
    '[Adventure] Sync with Firebase'
);
