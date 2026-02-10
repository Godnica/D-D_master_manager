import { createAction, props } from '@ngrx/store';
import { Achievement } from '../../interfaces/achievement';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { NPC } from '../../interfaces/npc';
import { Notes } from '../../interfaces/notes';
import { Pgs } from '../../interfaces/pgs';
import { Ability } from '../../interfaces/abilities';

export const loadAdventureEnvironment = createAction(
    '[Adventure] Load Environment',
    props<{ adventureId: string }>()
);

export const loadAdventureEnvironmentSuccess = createAction(
    '[Adventure] Load Environment Success',
    props<{ achievements: Achievement[], bonusMalus: BonusMalus[], npcs: NPC[], notes: Notes[], pgs: Pgs[], abilities: Ability[] }>()
);

export const updateAchievements = createAction(
    '[Adventure] Update Achievements',
    props<{ achievements: Achievement[] }>()
);

export const updateNpcs = createAction(
    '[Adventure] Update NPCS',
    props<{ npcs: NPC[] }>()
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

export const syncWithFirebase = createAction(
    '[Adventure] Sync with Firebase'
);
