import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { Store } from '@ngrx/store';
import { Observable, take } from 'rxjs';
import { selectNpcs } from '../../../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { NPC } from '../../../../interfaces/npc';
import { AbilityOutcome, Ability_for } from '../../../../interfaces/abilities';
import { ItemDialogComponent } from '../../../../components/dialogs/item-dialog.component';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';
import { Award } from '../../../../interfaces/award';
import { AwardComponent } from '../../../../components/award/award.component';
import { Characteristics, CharacteristicsColors } from '../../../../constants/characteristics';
import { ImportAbilitiesDialogComponent } from '../../../../components/dialogs/import-abilities-dialog.component';
import { mergeAbilitiesById } from '../../../../utils/npc-abilities.utils';
import { ImagePreviewDialogComponent } from '../../../../components/dialogs/image-preview-dialog.component';

type OutcomeCard = {
  key: AbilityOutcome;
  label: string;
  cssClass: string;
  award: Award;
};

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
    MatChipsModule,
    AwardComponent
  ],
  templateUrl: './npcs-section.component.html',
  styleUrl: './npcs-section.component.scss'
})
export class NpcsSectionComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  npcs$: Observable<NPC[]> = this.store.select(selectNpcs);

  addNpc(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Png' },
      width: '900px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result: NPC | undefined) => {
      if (!result) {
        return;
      }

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
      if (!result) {
        return;
      }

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
      if (!result) {
        return;
      }

      this.npcs$.pipe(take(1)).subscribe(current => {
        const updated = [...current];
        updated.splice(index, 1);
        this.store.dispatch(AdventureActions.updateNpcs({ npcs: updated }));
      });
    });
  }

  importAbilitiesForNpc(index: number, strategy: 'merge' | 'replace'): void {
    this.npcs$.pipe(take(1)).subscribe(current => {
      const npc = current[index];
      if (!npc) {
        return;
      }

      const dialogRef = this.dialog.open(ImportAbilitiesDialogComponent, {
        width: '900px',
        maxWidth: '94vw',
        data: {
          selectedAbilityIds: (npc.abilities || []).map(ability => ability.id)
        }
      });

      dialogRef.afterClosed().subscribe(selected => {
        if (!selected?.length) {
          return;
        }

        const updatedNpcs = [...current];
        const updatedNpc: NPC = { ...npc };
        updatedNpc.abilities = mergeAbilitiesById(npc.abilities || [], selected, strategy);
        updatedNpcs[index] = updatedNpc;
        this.store.dispatch(AdventureActions.updateNpcs({ npcs: updatedNpcs }));
      });
    });
  }

  openNpcImage(npc: NPC, event: Event): void {
    event.stopPropagation();
    event.preventDefault();

    if (!npc.image) {
      return;
    }

    this.dialog.open(ImagePreviewDialogComponent, {
      width: '92vw',
      maxWidth: '900px',
      data: {
        imageUrl: npc.image,
        title: npc.name
      }
    });
  }

  applyOutcome(npcIndex: number, abilityIndex: number, outcome: AbilityOutcome): void {
    this.updateNpcAbility(npcIndex, abilityIndex, ability => {
      if (ability.tested && !ability.ripetibile) {
        return ability;
      }

      return {
        ...ability,
        tested: true,
        result: outcome
      };
    });
  }

  resetOutcome(npcIndex: number, abilityIndex: number): void {
    this.updateNpcAbility(npcIndex, abilityIndex, ability => {
      if (!ability.ripetibile) {
        return ability;
      }

      const resetAbility: Ability_for = {
        ...ability,
        tested: false
      };
      delete resetAbility.result;
      return resetAbility;
    });
  }

  getCharColor(charName: string): string {
    return CharacteristicsColors[charName.toLowerCase() as Characteristics] || '#666';
  }

  canInteract(ability: Ability_for): boolean {
    return !ability.tested || !!ability.ripetibile;
  }

  testedCount(npc: NPC): number {
    return (npc.abilities || []).filter(ability => ability.tested).length;
  }

  getOutcomeCards(ability: Ability_for): OutcomeCard[] {
    const cards: OutcomeCard[] = [];

    if (ability.successo) {
      cards.push({
        key: 'successo',
        label: 'Successo',
        cssClass: 'success',
        award: ability.successo
      });
    }
    if (ability.fallimento) {
      cards.push({
        key: 'fallimento',
        label: 'Fallimento',
        cssClass: 'failure',
        award: ability.fallimento
      });
    }
    if (ability.successoCritico) {
      cards.push({
        key: 'successoCritico',
        label: 'Successo Critico',
        cssClass: 'crit-success',
        award: ability.successoCritico
      });
    }
    if (ability.fallimentoCritico) {
      cards.push({
        key: 'fallimentoCritico',
        label: 'Fallimento Critico',
        cssClass: 'crit-failure',
        award: ability.fallimentoCritico
      });
    }

    return cards;
  }

  getResultLabel(result?: AbilityOutcome): string {
    if (!result) {
      return '';
    }

    const labels: Record<AbilityOutcome, string> = {
      successo: 'Successo',
      fallimento: 'Fallimento',
      successoCritico: 'Successo Critico',
      fallimentoCritico: 'Fallimento Critico'
    };

    return labels[result];
  }

  private updateNpcAbility(
    npcIndex: number,
    abilityIndex: number,
    updater: (ability: Ability_for) => Ability_for
  ): void {
    this.npcs$.pipe(take(1)).subscribe(current => {
      const npc = current[npcIndex];
      if (!npc) {
        return;
      }

      const abilities = [...(npc.abilities || [])];
      const targetAbility = abilities[abilityIndex];
      if (!targetAbility) {
        return;
      }

      abilities[abilityIndex] = updater(targetAbility);
      const updatedNpc: NPC = { ...npc, abilities };
      const updated = [...current];
      updated[npcIndex] = updatedNpc;

      this.store.dispatch(AdventureActions.updateNpcs({ npcs: updated }));
    });
  }
}
