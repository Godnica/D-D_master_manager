import { createAction, props } from '@ngrx/store';
import { Badges } from '../../interfaces/badges';
import { Notes } from '../../interfaces/notes';
import { Pgs } from '../../interfaces/pgs';

export const loadAdventureEnvironment = createAction(
    '[Adventure] Load Environment',
    props<{ adventureId: string }>()
);

export const loadAdventureEnvironmentSuccess = createAction(
    '[Adventure] Load Environment Success',
    props<{ badges: Badges[], notes: Notes[], pgs: Pgs[] }>()
);

export const updateBadges = createAction(
    '[Adventure] Update Badges',
    props<{ badges: Badges[] }>()
);

export const updateNotes = createAction(
    '[Adventure] Update Notes',
    props<{ notes: Notes[] }>()
);

export const updatePgs = createAction(
    '[Adventure] Update Pgs',
    props<{ pgs: Pgs[] }>()
);

export const syncWithFirebase = createAction(
    '[Adventure] Sync with Firebase'
);
