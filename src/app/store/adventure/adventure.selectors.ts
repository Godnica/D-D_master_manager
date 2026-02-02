import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AdventureState } from './adventure.reducer';

export const selectAdventureState = createFeatureSelector<AdventureState>('adventure');

export const selectBadges = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.badges
);

export const selectNotes = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.notes
);

export const selectPgs = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.pgs
);

export const selectIsLoading = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.isLoading
);
