import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, take } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { selectEncounters, selectPgs, selectTreasures } from '../../../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { Encounter, Monster } from '../../../../interfaces/encounters';
import { Pgs } from '../../../../interfaces/pgs';
import { exp, level } from '../../../../constants/exp';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';

type Difficulty = 'facile' | 'medio' | 'difficile' | 'letale' | 'N/A';

@Component({
    selector: 'app-encounters-section',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatCardModule,
        MatExpansionModule,
        MatIconModule,
        MatChipsModule,
        MatDividerModule,
        MatFormFieldModule,
        MatInputModule,
        MatDialogModule,
        MatTooltipModule
    ],
    templateUrl: './encounters-section.component.html',
    styleUrl: './encounters-section.component.scss'
})
export class EncountersSectionComponent {
    private store = inject(Store);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private dialog = inject(MatDialog);

    encounters$ = this.store.select(selectEncounters);
    pgs$ = this.store.select(selectPgs);
    treasures$ = this.store.select(selectTreasures);

    vm$ = combineLatest({ encounters: this.encounters$, pgs: this.pgs$, treasures: this.treasures$ });

    // New monster form state: encounterId -> partial monster
    newMonsterForm: Record<string, Partial<Monster>> = {};
    showMonsterForm: Record<string, boolean> = {};

    // New encounter form
    showNewEncounterForm = false;
    newEncounterName = '';
    newEncounterDesc = '';

    addEncounter(encounters: Encounter[]): void {
        if (!this.newEncounterName.trim()) return;
        const newEnc: Encounter = {
            id: crypto.randomUUID(),
            name: this.newEncounterName.trim(),
            description: this.newEncounterDesc.trim(),
            monsters: [],
            closed: false
        };
        this.store.dispatch(AdventureActions.updateEncounters({ encounters: [...encounters, newEnc] }));
        this.newEncounterName = '';
        this.newEncounterDesc = '';
        this.showNewEncounterForm = false;
    }

    deleteEncounter(encounters: Encounter[], id: string): void {
        const ref = this.dialog.open(ConfirmDialogComponent, {
            data: { title: 'Elimina incontro', message: 'Eliminare definitivamente questo incontro?' }
        });
        ref.afterClosed().subscribe(confirmed => {
            if (confirmed) {
                this.store.dispatch(AdventureActions.updateEncounters({ encounters: encounters.filter(e => e.id !== id) }));
            }
        });
    }

    toggleMonsterForm(encounterId: string): void {
        this.showMonsterForm[encounterId] = !this.showMonsterForm[encounterId];
        if (!this.newMonsterForm[encounterId]) {
            this.newMonsterForm[encounterId] = { name: '', description: '', gs: 0, xp: 0 };
        }
    }

    addMonster(encounters: Encounter[], encounterId: string): void {
        const form = this.newMonsterForm[encounterId];
        if (!form?.name?.trim()) return;

        const monster: Monster = {
            id: crypto.randomUUID(),
            name: form.name!.trim(),
            description: form.description ?? '',
            gs: form.gs ?? 0,
            xp: form.xp ?? 0
        };

        const updated = encounters.map(e =>
            e.id === encounterId ? { ...e, monsters: [...(e.monsters ?? []), monster] } : e
        );
        this.store.dispatch(AdventureActions.updateEncounters({ encounters: updated }));
        this.newMonsterForm[encounterId] = { name: '', description: '', gs: 0, xp: 0 };
        this.showMonsterForm[encounterId] = false;
    }

    removeMonster(encounters: Encounter[], encounterId: string, monsterId: string): void {
        const updated = encounters.map(e =>
            e.id === encounterId ? { ...e, monsters: (e.monsters ?? []).filter(m => m.id !== monsterId) } : e
        );
        this.store.dispatch(AdventureActions.updateEncounters({ encounters: updated }));
    }

    calculateDifficulty(encounter: Encounter, pgs: Pgs[]): Difficulty {
        if (!pgs?.length || !encounter.monsters?.length) return 'N/A';

        const totalMonsterXp = encounter.monsters.reduce((sum, m) => sum + (m.xp ?? 0), 0);

        let groupFacile = 0, groupMedio = 0, groupDifficile = 0, groupLetale = 0;
        for (const pg of pgs) {
            const row = exp.find(e => e.livello === pg.level) ?? exp[0];
            groupFacile += row.facile;
            groupMedio += row.medio;
            groupDifficile += row.difficile;
            groupLetale += row.letale;
        }

        if (totalMonsterXp >= groupLetale) return 'letale';
        if (totalMonsterXp >= groupDifficile) return 'difficile';
        if (totalMonsterXp >= groupMedio) return 'medio';
        if (totalMonsterXp >= groupFacile) return 'facile';
        return 'facile';
    }

    totalXp(encounter: Encounter): number {
        return (encounter.monsters ?? []).reduce((sum, m) => sum + (m.xp ?? 0), 0);
    }

    assignLoot(encounterId: string): void {
        this.route.parent?.params.pipe(take(1)).subscribe(params => {
            const adventureId = params['id'];
            this.router.navigate(['/adventures', adventureId, 'tesori'], {
                queryParams: { encounter: encounterId }
            });
        });
    }

    resolveEncounter(encounters: Encounter[], pgs: Pgs[], encounter: Encounter): void {
        if (encounter.closed || !pgs.length) return;

        const xpPerPg = Math.floor(this.totalXp(encounter) / pgs.length);
        const updatedPgs = pgs.map(pg => {
            const newXp = (pg.experience ?? 0) + xpPerPg;
            const levelRow = [...level].reverse().find(l => newXp >= l.xp);
            const newLevel = levelRow ? levelRow.livello : pg.level;
            return { ...pg, experience: newXp, level: newLevel };
        });

        const updatedEncounters = encounters.map(e =>
            e.id === encounter.id ? { ...e, closed: true } : e
        );

        this.store.dispatch(AdventureActions.updatePgs({ pgs: updatedPgs }));
        this.store.dispatch(AdventureActions.updateEncounters({ encounters: updatedEncounters }));
    }

    difficultyColor(diff: Difficulty): string {
        const map: Record<string, string> = {
            facile: 'diff-easy',
            medio: 'diff-medium',
            difficile: 'diff-hard',
            letale: 'diff-lethal',
            'N/A': 'diff-na'
        };
        return map[diff] ?? 'diff-na';
    }

    coinLabel(type: string): string {
        const labels: Record<string, string> = { mr: 'Rame', ma: 'Argento', mo: 'Oro', mp: 'Platino' };
        return labels[type] ?? type;
    }

    treasureCoinEntries(treasure: Encounter['treasure']): { key: string; value: number }[] {
        if (!treasure?.monete) return [];
        return Object.entries(treasure.monete)
            .filter(([, v]) => (v as number) > 0)
            .map(([key, value]) => ({ key, value: value as number }));
    }
}
