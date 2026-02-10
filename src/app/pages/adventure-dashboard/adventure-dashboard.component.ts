import { Component, OnInit, AfterViewInit, inject, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import gsap from 'gsap';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { listAnimation, fadeSlide } from '../../animations/common-animations';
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
import { AchievementsCardComponent } from '../../components/achievements-card/achievements-card.component';
import { BonusMalusCardComponent } from '../../components/bonus-malus-card/bonus-malus-card.component';
import { NpcsCardComponent } from '../../components/npcs-card/npcs-card.component';
import { NotesCardComponent } from '../../components/notes-card/notes-card.component';
import { PgsCardComponent } from '../../components/pgs-card/pgs-card.component';
import { UserMenuComponent } from '../../components/user-menu.component';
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
        AchievementsCardComponent,
        BonusMalusCardComponent,
        NpcsCardComponent,
        NotesCardComponent,
        PgsCardComponent,
        UserMenuComponent
    ],
    templateUrl: './adventure-dashboard.component.html',
    styleUrl: './adventure-dashboard.component.scss',
    animations: [listAnimation, fadeSlide]
})
export class AdventureDashboardComponent implements OnInit, AfterViewInit {
    @ViewChild('logo') logo!: ElementRef;
    @ViewChild('welcomeMessage') welcomeMessage!: ElementRef;
    @ViewChildren('navItem', { read: ElementRef }) navItems!: QueryList<ElementRef>;

    public route = inject(ActivatedRoute);
    private adventureService = inject(AdventureService);
    private authService = inject(AuthService);
    private store = inject(Store);

    adventure$: Observable<Adventure | null> = of(null);
    sections = [
        { id: 'stanze', name: 'Stanze', icon: 'castle' },
        { id: 'png', name: 'PNG', icon: 'groups' },
        { id: 'prove', name: 'Prove Abilità', icon: 'auto_fix_high' },
        { id: 'incontri', name: 'Incontri', icon: 'shield' },
        { id: 'tesori', name: 'Tesori', icon: 'diamond' }
    ];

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

    ngAfterViewInit() {
        this.initGsapAnimations();
    }

    private initGsapAnimations() {
        // Timeline for sidebar entrance
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(this.logo.nativeElement, {
            duration: 1.2,
            y: -50,
            opacity: 0,
            scale: 0.8,
            rotation: -10,
            ease: 'back.out(1.7)'
        })
            .from(this.navItems.map(item => item.nativeElement), {
                duration: 0.8,
                x: -30,
                opacity: 0,
                stagger: 0.1,
                clearProps: 'all'
            }, "-=0.6");

        if (this.welcomeMessage) {
            tl.from(this.welcomeMessage.nativeElement, {
                duration: 1,
                y: 30,
                opacity: 0,
                ease: 'power2.out'
            }, "-=0.4");
        }
    }
}
