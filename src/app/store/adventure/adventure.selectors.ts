import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AdventureState } from './adventure.reducer';

export const selectAdventureState = createFeatureSelector<AdventureState>('adventure');

export const selectAchievements = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.achievements
);

export const selectBonusMalus = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.bonusMalus
);

export const selectNpcs = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.npcs
);

export const selectNotes = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.notes
);

export const selectPgs = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.pgs
);

export const selectAbilities = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.abilities
);

export const selectIsLoading = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.isLoading
);
