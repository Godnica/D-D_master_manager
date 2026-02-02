import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of, from } from 'rxjs';
import { switchMap, map, catchError, withLatestFrom, filter } from 'rxjs/operators';
import * as AdventureActions from './adventure.actions';
import { AdventureService } from '../../services/adventure.service';
import { AuthService } from '../../services/auth.service';
import { selectAdventureState } from './adventure.selectors';
import { ActivatedRoute } from '@angular/router';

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
                                    badges: adventure?.badges || [],
                                    notes: adventure?.notes || [],
                                    pgs: adventure?.pgs || []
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
                AdventureActions.updateBadges,
                AdventureActions.updateNotes,
                AdventureActions.updatePgs
            ),
            withLatestFrom(
                this.store.select(selectAdventureState),
                this.authService.user$
            ),
            filter(([action, state, user]) => !!user && !!state.adventureId),
            switchMap(([action, state, user]) => {
                const data: Partial<any> = {};
                if (action.type === AdventureActions.updateBadges.type) data['badges'] = state.badges;
                if (action.type === AdventureActions.updateNotes.type) data['notes'] = state.notes;
                if (action.type === AdventureActions.updatePgs.type) data['pgs'] = state.pgs;

                return from(this.adventureService.updateAdventureEnvironment(user!.uid, state.adventureId!, data)).pipe(
                    map(() => ({ type: '[Adventure] Sync Success' })),
                    catchError(error => of({ type: '[Adventure] Sync Error', error }))
                );
            })
        )
    );
}
