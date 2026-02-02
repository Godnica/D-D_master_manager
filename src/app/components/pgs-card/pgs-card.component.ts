import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { selectPgs } from '../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { Pgs } from '../../interfaces/pgs';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-pgs-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDialogModule
  ],
  template: `
    <mat-card class="dashboard-card">
      <mat-card-header>
        <div mat-card-avatar>
          <mat-icon color="warn">groups</mat-icon>
        </div>
        <mat-card-title>Player Characters (PGs)</mat-card-title>
        <mat-card-subtitle>Eroi dell'avventura</mat-card-subtitle>
        <span class="spacer"></span>
        <button mat-icon-button color="primary" (click)="addItem()">
          <mat-icon>add</mat-icon>
        </button>
      </mat-card-header>
      <mat-card-content>
        @if (pgs$ | async; as pgs) {
          @if (pgs.length > 0) {
            <mat-list>
              @for (pg of pgs; track pg.name; let i = $index) {
                <mat-list-item>
                  <div matListItemTitle>{{ pg.name }}</div>
                  <div matListItemLine>Giocatore: {{ pg.player }} | Livello: {{ pg.level }}</div>
                  <div matListItemMeta class="actions">
                    <button mat-icon-button (click)="editItem(pg, i)">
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
              <p>Nessun personaggio giocante. Aggiungi i PG che partecipano a questa avventura.</p>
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
  `]
})
export class PgsCardComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  pgs$: Observable<Pgs[]> = this.store.select(selectPgs);

  addItem() {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Pg' },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.pgs$.pipe(take(1)).subscribe(current => {
          this.store.dispatch(AdventureActions.updatePgs({
            pgs: [...current, result]
          }));
        });
      }
    });
  }

  editItem(item: Pgs, index: number) {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Pg', editItem: item },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.pgs$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated[index] = result;
          this.store.dispatch(AdventureActions.updatePgs({
            pgs: updated
          }));
        });
      }
    });
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina PG',
        message: 'Sei sicuro di voler eliminare questo personaggio giocante?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.pgs$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.store.dispatch(AdventureActions.updatePgs({
            pgs: updated
          }));
        });
      }
    });
  }
}
