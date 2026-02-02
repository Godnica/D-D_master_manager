import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { selectBadges } from '../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { Badges } from '../../interfaces/badges';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-badges-card',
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
          <mat-icon color="accent">military_tech</mat-icon>
        </div>
        <mat-card-title>Badges</mat-card-title>
        <mat-card-subtitle>Bonus e Malus dell'avventura</mat-card-subtitle>
        <span class="spacer"></span>
        <button mat-icon-button color="primary" (click)="addItem()">
          <mat-icon>add</mat-icon>
        </button>
      </mat-card-header>
      <mat-card-content>
        @if (badges$ | async; as badges) {
          @if (badges.length > 0) {
            <mat-list>
              @for (badge of badges; track badge.name; let i = $index) {
                <mat-list-item>
                  <mat-icon matListItemIcon [style.color]="badge.color || 'primary'">
                    {{ badge.icon || 'star' }}
                  </mat-icon>
                  <div matListItemTitle>{{ badge.name }}</div>
                  <div matListItemLine>{{ badge.description }}</div>
                  @if (badge.value !== undefined) {
                    <div matListItemMeta class="badge-value" [class.positive]="badge.value > 0" [class.negative]="badge.value < 0">
                      {{ badge.value > 0 ? '+' : '' }}{{ badge.value }}
                    </div>
                  }
                  <div matListItemMeta class="actions">
                    <button mat-icon-button (click)="editItem(badge, i)">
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
              <p>Nessun badge presente. I badge servono a regolare bonus, malus o CD dell'avventura.</p>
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
    .badge-value {
      font-weight: bold;
      margin-right: 16px;
      &.positive { color: #2e7d32; }
      &.negative { color: #d32f2f; }
    }
    .actions {
      display: flex;
    }
  `]
})
export class BadgesCardComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  badges$: Observable<Badges[]> = this.store.select(selectBadges);

  addItem() {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Badge' },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.badges$.pipe(take(1)).subscribe(current => {
          this.store.dispatch(AdventureActions.updateBadges({
            badges: [...current, result]
          }));
        });
      }
    });
  }

  editItem(item: Badges, index: number) {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Badge', editItem: item },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.badges$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated[index] = result;
          this.store.dispatch(AdventureActions.updateBadges({
            badges: updated
          }));
        });
      }
    });
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Badge',
        message: 'Sei sicuro di voler eliminare questo badge?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.badges$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.store.dispatch(AdventureActions.updateBadges({
            badges: updated
          }));
        });
      }
    });
  }
}
