import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { selectBonusMalus } from '../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../dialogs/confirm-dialog.component';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { listAnimation, fadeSlide } from '../../animations/common-animations';

@Component({
  selector: 'app-bonus-malus-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatDialogModule
  ],
  templateUrl: './bonus-malus-card.component.html',
  styleUrl: './bonus-malus-card.component.scss',
  animations: [listAnimation, fadeSlide]
})
export class BonusMalusCardComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  bonusMalus$: Observable<BonusMalus[]> = this.store.select(selectBonusMalus);

  addItem() {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'BonusMalus' },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.bonusMalus$.pipe(take(1)).subscribe(current => {
          this.store.dispatch(AdventureActions.updateBonusMalus({
            bonusMalus: [...current, result]
          }));
        });
      }
    });
  }

  editItem(item: BonusMalus, index: number) {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'BonusMalus', editItem: item },
      width: '450px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.bonusMalus$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated[index] = result;
          this.store.dispatch(AdventureActions.updateBonusMalus({
            bonusMalus: updated
          }));
        });
      }
    });
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Bonus/Malus',
        message: 'Sei sicuro di voler eliminare questo effetto?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.bonusMalus$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.store.dispatch(AdventureActions.updateBonusMalus({
            bonusMalus: updated
          }));
        });
      }
    });
  }
}
