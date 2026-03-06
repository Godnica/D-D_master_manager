import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of, from } from 'rxjs';
import { switchMap, map, catchError, withLatestFrom, filter } from 'rxjs/operators';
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

    // Effect to load environment when requested
    loadEnvironment$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AdventureActions.loadAdventureEnvironment),
            switchMap(({ adventureId }) =>
                this.authService.user$.pipe(
                    filter(user => !!user),
                    switchMap(user =>
                        this.adventureService.getAdventure(user!.uid, adventureId).pipe(
                            map(adventure =>
                                AdventureActions.loadAdventureEnvironmentSuccess({
                                    achievements: adventure?.achievements || [],
                                    bonusMalus: adventure?.bonusMalus || [],
                                    npcs: adventure?.npcs || [],
                                    items: adventure?.items || [],
                                    rooms: adventure?.rooms || [],
                                    dungeons: adventure?.dungeons || [],
                                    notes: adventure?.notes || [],
                                    pgs: adventure?.pgs || [],
                                    abilities: adventure?.abilities || []
                                })
                            ),
                            catchError(error => of({ type: '[Adventure] Load Environment Error', error }))
                        )
                    )
                )
            )
        )
    );

    // Effect to sync state to Firebase whenever it changes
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
                AdventureActions.updateAbilities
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

                return from(this.adventureService.updateAdventureEnvironment(user!.uid, state.adventureId!, data)).pipe(
                    map(() => ({ type: '[Adventure] Sync Success' })),
                    catchError(error => of({ type: '[Adventure] Sync Error', error }))
                );
            })
        )
    );
}
