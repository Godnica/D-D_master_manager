import { createReducer, on } from '@ngrx/store';
import * as AdventureActions from './adventure.actions';
import { Badges } from '../../interfaces/badges';
import { Notes } from '../../interfaces/notes';
import { Pgs } from '../../interfaces/pgs';

export interface AdventureState {
    adventureId: string | null;
    badges: Badges[];
    notes: Notes[];
    pgs: Pgs[];
    isLoading: boolean;
    error: any;
}

export const initialState: AdventureState = {
    adventureId: null,
    badges: [],
    notes: [],
    pgs: [],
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
    on(AdventureActions.loadAdventureEnvironmentSuccess, (state, { badges, notes, pgs }) => ({
        ...state,
        badges,
        notes,
        pgs,
        isLoading: false
    })),
    on(AdventureActions.updateBadges, (state, { badges }) => ({
        ...state,
        badges
    })),
    on(AdventureActions.updateNotes, (state, { notes }) => ({
        ...state,
        notes
    })),
    on(AdventureActions.updatePgs, (state, { pgs }) => ({
        ...state,
        pgs
    }))
);
