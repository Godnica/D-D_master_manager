import { Component, OnInit, inject } from '@angular/core';
import { listAnimation, fadeSlide, sidebarNavStagger } from '../../animations/common-animations';
import { CommonModule, AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Store } from '@ngrx/store';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { AchievementsCardComponent } from '../../components/achievements-card/achievements-card.component';
import { BonusMalusCardComponent } from '../../components/bonus-malus-card/bonus-malus-card.component';
import { NotesCardComponent } from '../../components/notes-card/notes-card.component';
import { PgsCardComponent } from '../../components/pgs-card/pgs-card.component';
import { UserMenuComponent } from '../../components/user-menu.component';
import { AdventureService } from '../../services/adventure.service';
import { AuthService } from '../../services/auth.service';
import { Adventure } from '../../models/dnd-object.model';
import { Observable, of, combineLatest } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';
import { selectPgs, selectRooms } from '../../store/adventure/adventure.selectors';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
    selector: 'app-adventure-dashboard',
    standalone: true,
    imports: [
        CommonModule,
        AsyncPipe,
        RouterModule,
        MatSidenavModule,
        MatListModule,
        MatIconModule,
        MatToolbarModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        AchievementsCardComponent,
        BonusMalusCardComponent,
        NotesCardComponent,
        PgsCardComponent,
        UserMenuComponent,
        DragDropModule
    ],
    templateUrl: './adventure-dashboard.component.html',
    styleUrl: './adventure-dashboard.component.scss',
    animations: [listAnimation, fadeSlide, sidebarNavStagger]
})
export class AdventureDashboardComponent implements OnInit {
    public prefersReducedMotion =
        typeof window !== 'undefined' &&
        !!window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    public route = inject(ActivatedRoute);
    private adventureService = inject(AdventureService);
    private authService = inject(AuthService);
    private store = inject(Store);

    private readonly ROOM_COLORS = [
        '#ef4444', '#3b82f6', '#22c55e', '#a855f7',
        '#f97316', '#14b8a6', '#ec4899', '#f59e0b'
    ];

    adventure$: Observable<Adventure | null> = of(null);

    pgChips$ = combineLatest([
        this.store.select(selectPgs),
        this.store.select(selectRooms)
    ]).pipe(
        map(([pgs, rooms]) => {
            const roomIds = [...new Set(pgs.map(pg => pg.roomId).filter(Boolean))];
            const roomColorMap = new Map<string, string>(
                roomIds.map((id, i) => [id, this.ROOM_COLORS[i % this.ROOM_COLORS.length]])
            );
            return pgs.map(pg => ({
                pg,
                roomName: pg.roomId ? (rooms.find(r => r.id === pg.roomId)?.name ?? 'Stanza sconosciuta') : null,
                color: pg.roomId ? (roomColorMap.get(pg.roomId) ?? '#64748b') : '#64748b'
            }));
        })
    );
    sections = [
        { id: 'stanze', name: 'Stanze', icon: 'castle' },
        { id: 'png', name: 'PNG', icon: 'groups' },
        { id: 'items', name: 'Items', icon: 'inventory_2' },
        { id: 'prove', name: 'Prove Abilità', icon: 'auto_fix_high' },
        { id: 'incontri', name: 'Incontri', icon: 'shield' },
        { id: 'tesori', name: 'Tesori', icon: 'diamond' }
    ];

    readonly noDrop = () => false;

    get isRoot() {
        return this.route.children.length === 0;
    }

    ngOnInit() {
        this.adventure$ = this.authService.user$.pipe(
            switchMap(user => {
                if (!user) return of(null);
                return this.route.params.pipe(
                    switchMap(params => {
                        const id = params['id'];
                        if (id) {
                            // Load environment state
                            this.store.dispatch(AdventureActions.loadAdventureEnvironment({ adventureId: id }));
                            return this.adventureService.getAdventure(user.uid, id);
                        }
                        return of(null);
                    })
                );
            })
        );
    }
}
