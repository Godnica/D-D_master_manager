import { createReducer, on } from '@ngrx/store';
import * as AdventureActions from './adventure.actions';
import { Achievement } from '../../interfaces/achievement';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { NPC } from '../../interfaces/npc';
import { Notes } from '../../interfaces/notes';
import { Pgs } from '../../interfaces/pgs';
import { Ability } from '../../interfaces/abilities';
import { normalizeNpcs } from '../../utils/npc-abilities.utils';

export interface AdventureState {
    adventureId: string | null;
    achievements: Achievement[];
    bonusMalus: BonusMalus[];
    npcs: NPC[];
    notes: Notes[];
    pgs: Pgs[];
    abilities: Ability[];
    isLoading: boolean;
    error: any;
}

export const initialState: AdventureState = {
    adventureId: null,
    achievements: [],
    bonusMalus: [],
    npcs: [],
    notes: [],
    pgs: [],
    abilities: [],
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
    on(AdventureActions.loadAdventureEnvironmentSuccess, (state, { achievements, bonusMalus, npcs, notes, pgs, abilities }) => ({
        ...state,
        achievements,
        bonusMalus: bonusMalus || [],
        npcs: normalizeNpcs(npcs || []),
        notes,
        pgs,
        abilities: abilities || [],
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
    }))
);
