import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { Store } from '@ngrx/store';
import { Observable, take } from 'rxjs';
import { selectAbilities, selectNpcs } from '../../../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { NPC } from '../../../../interfaces/npc';
import { Ability } from '../../../../interfaces/abilities';
import { ItemDialogComponent } from '../../../../components/dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';
import { NpcAccordionComponent } from '../../../../components/npc-accordion/npc-accordion.component';

@Component({
  selector: 'app-npcs-section',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatExpansionModule,
    NpcAccordionComponent
  ],
  templateUrl: './npcs-section.component.html',
  styleUrl: './npcs-section.component.scss'
})
export class NpcsSectionComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  npcs$: Observable<NPC[]> = this.store.select(selectNpcs);
  abilities$: Observable<Ability[]> = this.store.select(selectAbilities);

  addNpc(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Png' },
      width: '900px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result: NPC | undefined) => {
      if (!result) return;
      this.npcs$.pipe(take(1)).subscribe(current => {
        this.store.dispatch(AdventureActions.updateNpcs({ npcs: [...current, result] }));
      });
    });
  }

  editNpc(npc: NPC, index: number): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Png', editItem: npc },
      width: '900px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result: NPC | undefined) => {
      if (!result) return;
      this.npcs$.pipe(take(1)).subscribe(current => {
        const updated = [...current];
        updated[index] = result;
        this.store.dispatch(AdventureActions.updateNpcs({ npcs: updated }));
      });
    });
  }

  deleteNpc(index: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina PNG',
        message: 'Sei sicuro di voler eliminare questo personaggio?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) return;
      this.npcs$.pipe(take(1)).subscribe(current => {
        const updated = [...current];
        updated.splice(index, 1);
        this.store.dispatch(AdventureActions.updateNpcs({ npcs: updated }));
      });
    });
  }

  onNpcUpdated(index: number, updatedNpc: NPC): void {
    this.npcs$.pipe(take(1)).subscribe(current => {
      const updated = [...current];
      updated[index] = updatedNpc;
      this.store.dispatch(AdventureActions.updateNpcs({ npcs: updated }));
    });
  }

  onNpcAbilityExported(ability: Ability): void {
    this.abilities$.pipe(take(1)).subscribe(current => {
      this.store.dispatch(AdventureActions.updateAbilities({ abilities: [...current, ability] }));
    });
  }
}
