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
  templateUrl: './notes-card.component.html',
  styleUrl: './notes-card.component.scss'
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
