import { createReducer, on } from '@ngrx/store';
import * as AdventureActions from './adventure.actions';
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
import { normalizeItems, normalizeNpcs, normalizeRooms } from '../../utils/npc-abilities.utils';

export interface AdventureState {
    adventureId: string | null;
    achievements: Achievement[];
    bonusMalus: BonusMalus[];
    npcs: NPC[];
    items: AdventureItem[];
    rooms: Room[];
    dungeons: Dungeon[];
    notes: Notes[];
    pgs: Pgs[];
    abilities: Ability[];
    treasures: TreasureCumulo[];
    encounters: Encounter[];
    isLoading: boolean;
    error: any;
}

export const initialState: AdventureState = {
    adventureId: null,
    achievements: [],
    bonusMalus: [],
    npcs: [],
    items: [],
    rooms: [],
    dungeons: [],
    notes: [],
    pgs: [],
    abilities: [],
    treasures: [],
    encounters: [],
    isLoading: false,
    error: null
};

export const adventureReducer = createReducer(
    initialState,
    on(AdventureActions.loadAdventureEnvironment, (state, { adventureId }) => ({
        ...state,
        adventureId,
        isLoading: true
    })),
    on(AdventureActions.loadAdventureEnvironmentSuccess, (state, { achievements, bonusMalus, npcs, items, rooms, dungeons, notes, pgs, abilities, treasures, encounters }) => ({
        ...state,
        achievements,
        bonusMalus: bonusMalus || [],
        npcs: normalizeNpcs(npcs || []),
        items: normalizeItems(items || []),
        rooms: normalizeRooms(rooms || []),
        dungeons: dungeons || [],
        notes,
        pgs,
        abilities: abilities || [],
        treasures: treasures || [],
        encounters: encounters || [],
        isLoading: false
    })),
    on(AdventureActions.updateAchievements, (state, { achievements }) => ({
        ...state,
        achievements
    })),
    on(AdventureActions.updateNpcs, (state, { npcs }) => ({
        ...state,
        npcs: normalizeNpcs(npcs)
    })),
    on(AdventureActions.updateItems, (state, { items }) => ({
        ...state,
        items: normalizeItems(items)
    })),
    on(AdventureActions.updateRooms, (state, { rooms }) => ({
        ...state,
        rooms: normalizeRooms(rooms)
    })),
    on(AdventureActions.updateDungeons, (state, { dungeons }) => ({
        ...state,
        dungeons
    })),
    on(AdventureActions.updateBonusMalus, (state, { bonusMalus }) => ({
        ...state,
        bonusMalus
    })),
    on(AdventureActions.updateNotes, (state, { notes }) => ({
        ...state,
        notes
    })),
    on(AdventureActions.updatePgs, (state, { pgs }) => ({
        ...state,
        pgs
    })),
    on(AdventureActions.updateAbilities, (state, { abilities }) => ({
        ...state,
        abilities
    })),
    on(AdventureActions.updateTreasures, (state, { treasures }) => ({
        ...state,
        treasures
    })),
    on(AdventureActions.updateEncounters, (state, { encounters }) => ({
        ...state,
        encounters
    }))
);
