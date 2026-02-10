import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { Store } from '@ngrx/store';
import { selectNpcs } from '../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { NPC } from '../../interfaces/npc';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { listAnimation, fadeSlide } from '../../animations/common-animations';

@Component({
    selector: 'app-npcs-card',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatListModule,
        MatDialogModule,
        MatChipsModule
    ],
    template: `
    <mat-card class="dashboard-card">
      <mat-card-header>
        <div mat-card-avatar>
          <mat-icon color="primary">groups</mat-icon>
        </div>
        <mat-card-title>Personaggi Non Giocanti</mat-card-title>
        <mat-card-subtitle>PNG e Alleati dell'avventura</mat-card-subtitle>
        <span class="spacer"></span>
        <button mat-icon-button color="primary" (click)="addItem()">
          <mat-icon>add</mat-icon>
        </button>
      </mat-card-header>
      <mat-card-content>
        @if (npcs$ | async; as npcs) {
          @if (npcs.length > 0) {
            <mat-list [@listAnimation]="npcs.length">
              @for (npc of npcs; track npc.id; let i = $index) {
                <mat-list-item class="npc-item">
                  <div matListItemIcon class="npc-avatar-container">
                    @if (npc.image) {
                      <img [src]="npc.image" [alt]="npc.name" class="npc-avatar">
                    } @else {
                      <mat-icon>account_circle</mat-icon>
                    }
                  </div>
                  <div matListItemTitle>{{ npc.name }}</div>
                  <div matListItemLine>{{ npc.description }}</div>
                  <div matListItemLine>
                    <mat-chip-set>
                      @for (ability of npc.abilities; track ability.id) {
                        <mat-chip class="ability-chip">{{ ability.name }}</mat-chip>
                      }
                    </mat-chip-set>
                  </div>
                  <div matListItemMeta class="actions">
                    <button mat-icon-button (click)="editItem(npc, i)">
                      <mat-icon>edit</mat-icon>
                    </button>
                    <button mat-icon-button color="warn" (click)="deleteItem(i)">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </div>
                </mat-list-item>
              }
            </mat-list>
          } @else {
            <div class="empty-state">
              <p>Nessun NPC creato. Aggiungi i personaggi chiave con cui i giocatori possono interagire.</p>
            </div>
          }
        }
      </mat-card-content>
    </mat-card>
  `,
    styles: [`
    .dashboard-card {
      height: 100%;
      display: flex;
      flex-direction: column;
    }
    .npc-avatar-container {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f0f0f0;
    }
    .npc-avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .ability-chip {
      font-size: 0.75rem;
      min-height: 24px;
    }
    .spacer {
      flex: 1 1 auto;
    }
    .empty-state {
      padding: 24px;
      text-align: center;
      color: #6c757d;
      font-size: 0.9rem;
    }
    .actions {
      display: flex;
    }
    .npc-item {
      margin-bottom: 12px;
      border-bottom: 1px solid rgba(0,0,0,0.05);
      padding-bottom: 8px;
    }
  `],
    animations: [listAnimation, fadeSlide]
})
export class NpcsCardComponent {
    private store = inject(Store);
    private dialog = inject(MatDialog);

    npcs$: Observable<NPC[]> = this.store.select(selectNpcs);

    addItem() {
        const dialogRef = this.dialog.open(ItemDialogComponent, {
            data: { type: 'Png' },
            width: '500px'
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.npcs$.pipe(take(1)).subscribe(current => {
                    this.store.dispatch(AdventureActions.updateNpcs({
                        npcs: [...current, result]
                    }));
                });
            }
        });
    }

    editItem(npc: NPC, index: number) {
        const dialogRef = this.dialog.open(ItemDialogComponent, {
            data: { type: 'Png', editItem: npc },
            width: '500px'
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.npcs$.pipe(take(1)).subscribe(current => {
                    const updated = [...current];
                    updated[index] = result;
                    this.store.dispatch(AdventureActions.updateNpcs({
                        npcs: updated
                    }));
                });
            }
        });
    }

    deleteItem(index: number) {
        const dialogRef = this.dialog.open(ConfirmDialogComponent, {
            data: {
                title: 'Elimina NPC',
                message: 'Sei sicuro di voler eliminare questo personaggio?'
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.npcs$.pipe(take(1)).subscribe(current => {
                    const updated = [...current];
                    updated.splice(index, 1);
                    this.store.dispatch(AdventureActions.updateNpcs({
                        npcs: updated
                    }));
                });
            }
        });
    }
}
