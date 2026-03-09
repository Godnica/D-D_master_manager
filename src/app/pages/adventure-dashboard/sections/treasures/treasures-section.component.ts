import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, take } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { TreasureService } from '../../../../services/treasure.service';
import { selectTreasures, selectEncounters } from '../../../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { TreasureCumulo } from '../../../../interfaces/teasures';
import { Encounter } from '../../../../interfaces/encounters';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';

@Component({
    selector: 'app-treasures-section',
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
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        DragDropModule
    ],
    templateUrl: './treasures-section.component.html',
    styleUrl: './treasures-section.component.scss'
})
export class TreasuresSectionComponent implements OnInit {
    private store = inject(Store);
    private treasureService = inject(TreasureService);
    private dialog = inject(MatDialog);
    private route = inject(ActivatedRoute);

    treasures$ = this.store.select(selectTreasures);
    encounters$ = this.store.select(selectEncounters);

    activeEncounterId: string | null = null;
    activeEncounter: Encounter | null = null;

    // Per-cumulo coin transfer state: cumuoId -> { tipo -> { visible, amount } }
    coinTransfer: Record<string, Record<string, { visible: boolean; amount: number }>> = {};

    ngOnInit(): void {
        this.route.queryParams.pipe(take(1)).subscribe(params => {
            if (params['encounter']) {
                this.activeEncounterId = params['encounter'];
                this.encounters$.pipe(take(1)).subscribe(encounters => {
                    this.activeEncounter = encounters.find(e => e.id === this.activeEncounterId) ?? null;
                });
            }
        });
    }

    generate(): void {
        this.treasures$.pipe(take(1)).subscribe(treasures => {
            if (treasures.length > 0) {
                const ref = this.dialog.open(ConfirmDialogComponent, {
                    data: {
                        title: 'Cumulo esistente',
                        message: 'Il cumulo di tesori è già stato generato. Rigenerarlo cancellerà definitivamente tutti i dati esistenti. Questa azione è irreversibile. Continuare?'
                    }
                });
                ref.afterClosed().subscribe(confirmed => {
                    if (confirmed) this.doGenerate();
                });
            } else {
                this.doGenerate();
            }
        });
    }

    private doGenerate(): void {
        const treasures = this.treasureService.generateTreasures();
        this.store.dispatch(AdventureActions.updateTreasures({ treasures }));
    }

    reset(): void {
        this.store.dispatch(AdventureActions.updateTreasures({ treasures: [] }));
    }

    coinLabel(type: string): string {
        const labels: Record<string, string> = { mr: 'Rame', ma: 'Argento', mo: 'Oro', mp: 'Platino' };
        return labels[type] ?? type;
    }

    coinEntries(monete: any): { key: string; value: number }[] {
        return Object.entries(monete)
            .filter(([, v]) => (v as number) > 0)
            .map(([key, value]) => ({ key, value: value as number }));
    }

    // ─── Loot assignment ─────────────────────────────────────────────

    toggleCoinTransfer(cumuoId: number, tipo: string): void {
        const key = String(cumuoId);
        if (!this.coinTransfer[key]) this.coinTransfer[key] = {};
        if (!this.coinTransfer[key][tipo]) this.coinTransfer[key][tipo] = { visible: false, amount: 0 };
        this.coinTransfer[key][tipo].visible = !this.coinTransfer[key][tipo].visible;
    }

    isCoinTransferVisible(cumuoId: number, tipo: string): boolean {
        return this.coinTransfer[String(cumuoId)]?.[tipo]?.visible ?? false;
    }

    getCoinTransferAmount(cumuoId: number, tipo: string): number {
        return this.coinTransfer[String(cumuoId)]?.[tipo]?.amount ?? 0;
    }

    setCoinTransferAmount(cumuoId: number, tipo: string, amount: number): void {
        const key = String(cumuoId);
        if (!this.coinTransfer[key]) this.coinTransfer[key] = {};
        if (!this.coinTransfer[key][tipo]) this.coinTransfer[key][tipo] = { visible: true, amount: 0 };
        this.coinTransfer[key][tipo].amount = amount;
    }

    transferCoins(treasures: TreasureCumulo[], encounters: Encounter[], cumuoId: number, tipo: string): void {
        const amount = this.getCoinTransferAmount(cumuoId, tipo);
        if (!amount || amount <= 0 || !this.activeEncounter) return;

        const cumulo = treasures.find(t => t.id === cumuoId);
        if (!cumulo) return;
        const available = (cumulo.monete as any)[tipo] ?? 0;
        const toTransfer = Math.min(amount, available);
        if (toTransfer <= 0) return;

        const updatedTreasures = treasures.map(t => {
            if (t.id !== cumuoId) return t;
            return { ...t, monete: { ...t.monete, [tipo]: available - toTransfer } };
        });

        const enc = this.activeEncounter!;
        const encMonete = { ...(enc.treasure?.monete ?? {}) };
        (encMonete as any)[tipo] = ((encMonete as any)[tipo] ?? 0) + toTransfer;
        const updatedEncounters = encounters.map(e =>
            e.id === enc.id ? { ...e, treasure: { ...e.treasure, monete: encMonete } } : e
        );

        this.store.dispatch(AdventureActions.updateTreasures({ treasures: updatedTreasures }));
        this.store.dispatch(AdventureActions.updateEncounters({ encounters: updatedEncounters }));
        this.activeEncounter = updatedEncounters.find(e => e.id === enc.id) ?? null;

        // Reset input
        const key = String(cumuoId);
        if (this.coinTransfer[key]?.[tipo]) {
            this.coinTransfer[key][tipo].amount = 0;
            this.coinTransfer[key][tipo].visible = false;
        }
    }

    onItemDroppedToEncounter(event: CdkDragDrop<any>): void {
        if (!this.activeEncounter || event.previousContainer === event.container) return;

        const match = event.previousContainer.id.match(/^cumulo-(\d+)-(other|magic)$/);
        if (!match) return;
        const cumuoId = parseInt(match[1]);
        const itemType = match[2] as 'other' | 'magic';
        const item: string = event.item.data;

        combineLatest([this.treasures$, this.encounters$]).pipe(take(1)).subscribe(([treasures, encounters]) => {
            const cumulo = treasures.find(t => t.id === cumuoId);
            if (!cumulo) return;

            let updatedTreasures: TreasureCumulo[];
            if (itemType === 'other') {
                const data = cumulo.other?.other?.data ?? [];
                const idx = data.indexOf(item);
                if (idx === -1) return;
                const newData = [...data.slice(0, idx), ...data.slice(idx + 1)];
                updatedTreasures = treasures.map(t =>
                    t.id === cumuoId ? { ...t, other: { ...t.other, other: { ...t.other!.other!, data: newData } } } : t
                );
            } else {
                const magic = cumulo.other?.magic ?? [];
                const idx = magic.indexOf(item);
                if (idx === -1) return;
                const newMagic = [...magic.slice(0, idx), ...magic.slice(idx + 1)];
                updatedTreasures = treasures.map(t =>
                    t.id === cumuoId ? { ...t, other: { ...t.other, magic: newMagic } } : t
                );
            }

            const enc = this.activeEncounter!;
            const encOther = enc.treasure?.other ?? {};
            let updatedEncOther: Encounter['treasure'] = { monete: enc.treasure?.monete ?? {}, ...enc.treasure };
            if (itemType === 'other') {
                const otherData = encOther.other?.data ?? [];
                updatedEncOther = {
                    ...updatedEncOther,
                    other: { ...encOther, other: { value: cumulo.other!.other!.value, type: cumulo.other!.other!.type, data: [...otherData, item] } }
                };
            } else {
                updatedEncOther = { ...updatedEncOther, other: { ...encOther, magic: [...(encOther.magic ?? []), item] } };
            }

            const updatedEncounters = encounters.map(e =>
                e.id === enc.id ? { ...e, treasure: updatedEncOther } : e
            );

            this.store.dispatch(AdventureActions.updateTreasures({ treasures: updatedTreasures }));
            this.store.dispatch(AdventureActions.updateEncounters({ encounters: updatedEncounters }));
            this.activeEncounter = updatedEncounters.find(e => e.id === enc.id) ?? null;
        });
    }

    getEncounterLootListId(): string {
        return `encounter-loot-${this.activeEncounterId}`;
    }

    getCumuloListId(cumuoId: number, itemType: string): string {
        return `cumulo-${cumuoId}-${itemType}`;
    }

    encounterMoneteEntries(): { key: string; value: number }[] {
        const monete = this.activeEncounter?.treasure?.monete ?? {};
        return Object.entries(monete)
            .filter(([, v]) => (v as number) > 0)
            .map(([key, value]) => ({ key, value: value as number }));
    }
}
