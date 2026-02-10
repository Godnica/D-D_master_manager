import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { selectAchievements } from '../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { Achievement } from '../../interfaces/achievement';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { listAnimation, fadeSlide } from '../../animations/common-animations';

@Component({
  selector: 'app-achievements-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDialogModule
  ],
  templateUrl: './achievements-card.component.html',
  styleUrl: './achievements-card.component.scss',
  animations: [listAnimation, fadeSlide]
})
export class AchievementsCardComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  achievements$: Observable<Achievement[]> = this.store.select(selectAchievements);

  addItem() {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Achievement' },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.achievements$.pipe(take(1)).subscribe(current => {
          this.store.dispatch(AdventureActions.updateAchievements({
            achievements: [...current, result]
          }));
        });
      }
    });
  }

  editItem(item: Achievement, index: number) {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Achievement', editItem: item },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.achievements$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated[index] = result;
          this.store.dispatch(AdventureActions.updateAchievements({
            achievements: updated
          }));
        });
      }
    });
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Achievement',
        message: 'Sei sicuro di voler eliminare questo achievement?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.achievements$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.store.dispatch(AdventureActions.updateAchievements({
            achievements: updated
          }));
        });
      }
    });
  }
}
