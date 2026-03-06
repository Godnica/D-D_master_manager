import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { Store } from '@ngrx/store';
import { Observable, take } from 'rxjs';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { selectAbilities, selectItems } from '../../../../store/adventure/adventure.selectors';
import { AdventureItem } from '../../../../interfaces/item';
import { Ability, Ability_for } from '../../../../interfaces/abilities';
import { ItemDialogComponent } from '../../../../components/dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';
import { ImportAbilitiesDialogComponent } from '../../../../components/dialogs/import-abilities-dialog.component';
import { AbilityFormComponent } from '../../../../components/ability-form/ability-form.component';
import { mergeAbilitiesById } from '../../../../utils/npc-abilities.utils';
import { NpcAbilityPanelComponent } from '../../../../components/npc-ability-panel/npc-ability-panel.component';

@Component({
  selector: 'app-items-section',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatExpansionModule,
    NpcAbilityPanelComponent,
    AbilityFormComponent
  ],
  templateUrl: './items-section.component.html',
  styleUrl: './items-section.component.scss'
})
export class ItemsSectionComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  items$: Observable<AdventureItem[]> = this.store.select(selectItems);
  abilities$: Observable<Ability[]> = this.store.select(selectAbilities);

  showCreateAbilityForm: Record<number, boolean> = {};

  addItem(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Item' },
      width: '900px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result: AdventureItem | undefined) => {
      if (!result) {
        return;
      }

      this.items$.pipe(take(1)).subscribe(current => {
        this.store.dispatch(AdventureActions.updateItems({ items: [...current, result] }));
      });
    });
  }

  editItem(item: AdventureItem, index: number): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Item', editItem: item },
      width: '900px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result: AdventureItem | undefined) => {
      if (!result) {
        return;
      }

      this.items$.pipe(take(1)).subscribe(current => {
        const updated = [...current];
        updated[index] = result;
        this.store.dispatch(AdventureActions.updateItems({ items: updated }));
      });
    });
  }

  deleteItem(index: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Oggetto',
        message: 'Sei sicuro di voler eliminare questo oggetto?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) {
        return;
      }

      this.items$.pipe(take(1)).subscribe(current => {
        const updated = [...current];
        updated.splice(index, 1);
        this.store.dispatch(AdventureActions.updateItems({ items: updated }));
      });
    });
  }

  importAbilitiesForItem(index: number, strategy: 'merge' | 'replace'): void {
    this.items$.pipe(take(1)).subscribe(current => {
      const item = current[index];
      if (!item) {
        return;
      }

      const dialogRef = this.dialog.open(ImportAbilitiesDialogComponent, {
        width: '900px',
        maxWidth: '94vw',
        data: {
          selectedAbilityIds: (item.abilities || []).map(ability => ability.id)
        }
      });

      dialogRef.afterClosed().subscribe(selected => {
        if (!selected?.length) {
          return;
        }

        const updatedItems = [...current];
        const updatedItem: AdventureItem = { ...item };
        updatedItem.abilities = mergeAbilitiesById(item.abilities || [], selected, strategy);
        updatedItems[index] = updatedItem;
        this.store.dispatch(AdventureActions.updateItems({ items: updatedItems }));
      });
    });
  }

  toggleItemAbilityForm(itemIndex: number): void {
    this.showCreateAbilityForm = {
      ...this.showCreateAbilityForm,
      [itemIndex]: !this.showCreateAbilityForm[itemIndex]
    };
  }

  onItemCreateAbilitySaved(itemIndex: number, ability: Ability): void {
    this.items$.pipe(take(1)).subscribe(current => {
      const item = current[itemIndex];
      if (!item) return;

      const newAbility: Ability_for = {
        ...ability,
        tested: false,
        locallyCreated: true,
        exported: false
      };
      const updatedItem: AdventureItem = {
        ...item,
        abilities: [...(item.abilities || []), newAbility]
      };
      const updated = [...current];
      updated[itemIndex] = updatedItem;
      this.store.dispatch(AdventureActions.updateItems({ items: updated }));
    });
    this.showCreateAbilityForm = { ...this.showCreateAbilityForm, [itemIndex]: false };
  }

  onItemAbilityDeleted(itemIndex: number, abilityIndex: number): void {
    this.items$.pipe(take(1)).subscribe(current => {
      const item = current[itemIndex];
      if (!item) return;

      const abilities = (item.abilities || []).filter((_, i) => i !== abilityIndex);
      const updatedItem: AdventureItem = { ...item, abilities };
      const updated = [...current];
      updated[itemIndex] = updatedItem;
      this.store.dispatch(AdventureActions.updateItems({ items: updated }));
    });
  }

  onItemAbilityExported(itemIndex: number, abilityIndex: number, ability: Ability): void {
    this.items$.pipe(take(1)).subscribe(currentItems => {
      const item = currentItems[itemIndex];
      if (!item) return;

      const abilities = [...(item.abilities || [])];
      abilities[abilityIndex] = { ...abilities[abilityIndex], exported: true };
      const updatedItem: AdventureItem = { ...item, abilities };
      const updated = [...currentItems];
      updated[itemIndex] = updatedItem;
      this.store.dispatch(AdventureActions.updateItems({ items: updated }));
    });

    this.abilities$.pipe(take(1)).subscribe(currentAbilities => {
      this.store.dispatch(AdventureActions.updateAbilities({ abilities: [...currentAbilities, ability] }));
    });
  }

  testedCount(item: AdventureItem): number {
    return (item.abilities || []).filter(ability => ability.tested).length;
  }

  onItemAbilityUpdated(itemIndex: number, abilityIndex: number, updatedAbility: Ability_for): void {
    this.updateItemAbility(itemIndex, abilityIndex, () => updatedAbility);
  }

  private updateItemAbility(
    itemIndex: number,
    abilityIndex: number,
    updater: (ability: Ability_for) => Ability_for
  ): void {
    this.items$.pipe(take(1)).subscribe(current => {
      const item = current[itemIndex];
      if (!item) {
        return;
      }

      const abilities = [...(item.abilities || [])];
      const targetAbility = abilities[abilityIndex];
      if (!targetAbility) {
        return;
      }

      abilities[abilityIndex] = updater(targetAbility);
      const updatedItem: AdventureItem = { ...item, abilities };
      const updated = [...current];
      updated[itemIndex] = updatedItem;

      this.store.dispatch(AdventureActions.updateItems({ items: updated }));
    });
  }
}
