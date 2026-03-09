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

export const selectItems = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.items
);

export const selectRooms = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.rooms
);

export const selectDungeons = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.dungeons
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

export const selectTreasures = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.treasures
);

export const selectEncounters = createSelector(
    selectAdventureState,
    (state: AdventureState) => state.encounters
);
