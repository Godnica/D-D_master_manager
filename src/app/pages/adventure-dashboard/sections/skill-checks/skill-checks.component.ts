import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { Store } from '@ngrx/store';
import { selectAbilities } from '../../../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { Ability } from '../../../../interfaces/abilities';
import { ItemDialogComponent } from '../../../../components/dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';
import { Observable, take } from 'rxjs';
import { Characteristics, CharacteristicsColors } from '../../../../constants/characteristics';

@Component({
  selector: 'app-skill-checks',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatDialogModule,
    MatChipsModule
  ],
  templateUrl: './skill-checks.component.html',
  styleUrl: './skill-checks.component.scss'
})
export class SkillChecksComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  abilities$: Observable<Ability[]> = this.store.select(selectAbilities);

  getCharColor(charName: string): string {
    return CharacteristicsColors[charName.toLowerCase() as Characteristics] || '#666';
  }

  addItem() {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Prova' },
      width: '860px',
      maxWidth: '92vw'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.abilities$.pipe(take(1)).subscribe(current => {
          this.store.dispatch(AdventureActions.updateAbilities({
            abilities: [...current, result]
          }));
        });
      }
    });
  }

  editItem(item: Ability, index: number) {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Prova', editItem: item },
      width: '860px',
      maxWidth: '92vw'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.abilities$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated[index] = result;
          this.store.dispatch(AdventureActions.updateAbilities({
            abilities: updated
          }));
        });
      }
    });
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Prova',
        message: 'Sei sicuro di voler eliminare questa prova di abilità?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.abilities$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.store.dispatch(AdventureActions.updateAbilities({
            abilities: updated
          }));
        });
      }
    });
  }
}
