import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { selectNotes } from '../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { Notes } from '../../interfaces/notes';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-notes-card',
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
          <mat-icon color="primary">description</mat-icon>
        </div>
        <mat-card-title>Note</mat-card-title>
        <mat-card-subtitle>Appunti del Master</mat-card-subtitle>
        <span class="spacer"></span>
        <button mat-icon-button color="primary" (click)="addItem()">
          <mat-icon>add</mat-icon>
        </button>
      </mat-card-header>
      <mat-card-content>
        @if (notes$ | async; as notes) {
          @if (notes.length > 0) {
            <mat-list>
              @for (note of notes; track note.name; let i = $index) {
                <mat-list-item>
                  <div matListItemTitle>{{ note.name }}</div>
                  <div matListItemLine class="note-content">{{ note.content }}</div>
                  <div matListItemMeta class="actions">
                    <button mat-icon-button (click)="editItem(note, i)">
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
              <p>Nessuna nota presente. Usa questo spazio per appuntare dettagli importanti sull'avventura.</p>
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
    .note-content {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 300px;
    }
    .actions {
      display: flex;
    }
  `]
})
export class NotesCardComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  notes$: Observable<Notes[]> = this.store.select(selectNotes);

  addItem() {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Nota' },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.notes$.pipe(take(1)).subscribe(current => {
          this.store.dispatch(AdventureActions.updateNotes({
            notes: [...current, result]
          }));
        });
      }
    });
  }

  editItem(item: Notes, index: number) {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Nota', editItem: item },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.notes$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated[index] = result;
          this.store.dispatch(AdventureActions.updateNotes({
            notes: updated
          }));
        });
      }
    });
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Nota',
        message: 'Sei sicuro di voler eliminare questa nota?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.notes$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.store.dispatch(AdventureActions.updateNotes({
            notes: updated
          }));
        });
      }
    });
  }
}
