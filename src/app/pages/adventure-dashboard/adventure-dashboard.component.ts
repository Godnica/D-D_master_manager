import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { Store } from '@ngrx/store';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { BadgesCardComponent } from '../../components/badges-card/badges-card.component';
import { NotesCardComponent } from '../../components/notes-card/notes-card.component';
import { PgsCardComponent } from '../../components/pgs-card/pgs-card.component';
import { AdventureService } from '../../services/adventure.service';
import { AuthService } from '../../services/auth.service';
import { Adventure } from '../../models/dnd-object.model';
import { Observable, of } from 'rxjs';
import { switchMap, tap } from 'rxjs/operators';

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
        MatDividerModule,
        BadgesCardComponent,
        NotesCardComponent,
        PgsCardComponent
    ],
    templateUrl: './adventure-dashboard.component.html',
    styleUrl: './adventure-dashboard.component.scss'
})
export class AdventureDashboardComponent implements OnInit {
    public route = inject(ActivatedRoute);
    private adventureService = inject(AdventureService);
    private authService = inject(AuthService);
    private store = inject(Store);

    adventure$: Observable<Adventure | null> = of(null);
    sections = [
        { id: 'stanze', name: 'Stanze', icon: 'meeting_room' },
        { id: 'png', name: 'PNG', icon: 'person' },
        { id: 'prove', name: 'Prove Abilità', icon: 'casino' },
        { id: 'incontri', name: 'Incontri', icon: 'sports_kabaddi' },
        { id: 'tesori', name: 'Tesori', icon: 'paid' }
    ];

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
