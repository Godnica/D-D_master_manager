import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of, from, combineLatest } from 'rxjs';
import { switchMap, map, catchError, withLatestFrom, filter, take } from 'rxjs/operators';
import * as AdventureActions from './adventure.actions';
import { AdventureService } from '../../services/adventure.service';
import { AuthService } from '../../services/auth.service';
import { selectAdventureState } from './adventure.selectors';
import { normalizeItems, normalizeNpcs, normalizeRooms } from '../../utils/npc-abilities.utils';

@Injectable()
export class AdventureEffects {
    private actions$ = inject(Actions);
    private adventureService = inject(AdventureService);
    private authService = inject(AuthService);
    private store = inject(Store);

    // Effect to load environment + treasure loot when requested
    loadEnvironment$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AdventureActions.loadAdventureEnvironment),
            switchMap(({ adventureId }) =>
                this.authService.user$.pipe(
                    filter(user => !!user),
                    take(1),
                    switchMap(user =>
                        combineLatest([
                            this.adventureService.getAdventure(user!.uid, adventureId),
                            this.adventureService.getTreasureLoot(user!.uid, adventureId)
                        ]).pipe(
                            take(1),
                            map(([adventure, loot]) =>
                                AdventureActions.loadAdventureEnvironmentSuccess({
                                    achievements: adventure?.achievements || [],
                                    bonusMalus: adventure?.bonusMalus || [],
                                    npcs: adventure?.npcs || [],
                                    items: adventure?.items || [],
                                    rooms: adventure?.rooms || [],
                                    dungeons: adventure?.dungeons || [],
                                    notes: adventure?.notes || [],
                                    pgs: adventure?.pgs || [],
                                    abilities: adventure?.abilities || [],
                                    encounters: adventure?.encounters || [],
                                    treasures: loot || []
                                })
                            ),
                            catchError(error => of({ type: '[Adventure] Load Environment Error', error }))
                        )
                    )
                )
            )
        )
    );

    // Effect to sync adventure state to Firebase (excludes treasures — handled separately)
    syncToFirebase$ = createEffect(() =>
        this.actions$.pipe(
            ofType(
                AdventureActions.updateAchievements,
                AdventureActions.updateNpcs,
                AdventureActions.updateItems,
                AdventureActions.updateRooms,
                AdventureActions.updateDungeons,
                AdventureActions.updateBonusMalus,
                AdventureActions.updateNotes,
                AdventureActions.updatePgs,
                AdventureActions.updateAbilities,
                AdventureActions.updateEncounters
            ),
            withLatestFrom(
                this.store.select(selectAdventureState),
                this.authService.user$
            ),
            filter(([action, state, user]) => !!user && !!state.adventureId),
            switchMap(([action, state, user]) => {
                const data: Partial<any> = {};
                if (action.type === AdventureActions.updateAchievements.type) data['achievements'] = state.achievements;
                if (action.type === AdventureActions.updateNpcs.type) data['npcs'] = normalizeNpcs(state.npcs);
                if (action.type === AdventureActions.updateItems.type) data['items'] = normalizeItems(state.items);
                if (action.type === AdventureActions.updateRooms.type) data['rooms'] = normalizeRooms(state.rooms);
                if (action.type === AdventureActions.updateDungeons.type) data['dungeons'] = state.dungeons;
                if (action.type === AdventureActions.updateBonusMalus.type) data['bonusMalus'] = state.bonusMalus;
                if (action.type === AdventureActions.updateNotes.type) data['notes'] = state.notes;
                if (action.type === AdventureActions.updatePgs.type) data['pgs'] = state.pgs;
                if (action.type === AdventureActions.updateAbilities.type) data['abilities'] = state.abilities;
                if (action.type === AdventureActions.updateEncounters.type) data['encounters'] = state.encounters;

                return from(this.adventureService.updateAdventureEnvironment(user!.uid, state.adventureId!, data)).pipe(
                    map(() => ({ type: '[Adventure] Sync Success' })),
                    catchError(error => of({ type: '[Adventure] Sync Error', error }))
                );
            })
        )
    );

    // Dedicated effect to save treasure loot to adventure_loot path
    saveTreasureLoot$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AdventureActions.updateTreasures),
            withLatestFrom(
                this.store.select(selectAdventureState),
                this.authService.user$
            ),
            filter(([, state, user]) => !!user && !!state.adventureId),
            switchMap(([, state, user]) =>
                from(this.adventureService.saveTreasureLoot(user!.uid, state.adventureId!, state.treasures)).pipe(
                    map(() => ({ type: '[Adventure] Loot Sync Success' })),
                    catchError(error => {
                        console.error('[Adventure] Loot Sync Error — treasure not saved:', error);
                        return of({ type: '[Adventure] Loot Sync Error', error });
                    })
                )
            )
        )
    );
}
