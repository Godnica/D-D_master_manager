import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { Characteristics, CharacteristicsColors } from '../../constants/characteristics';
import { Ability, AbilityOutcome, Ability_for } from '../../interfaces/abilities';
import { Award } from '../../interfaces/award';
import { AwardComponent } from '../award/award.component';
import { ItemDialogComponent } from '../dialogs/item-dialog.component';

type OutcomeCard = {
  key: AbilityOutcome;
  label: string;
  cssClass: string;
  award: Award;
};

@Component({
  selector: 'app-npc-ability-panel',
  standalone: true,
  imports: [
    CommonModule,
    MatExpansionModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    AwardComponent
  ],
  templateUrl: './npc-ability-panel.component.html',
  styleUrl: './npc-ability-panel.component.scss'
})
export class NpcAbilityPanelComponent {
  private dialog = inject(MatDialog);

  @Input({ required: true }) ability!: Ability_for;
  @Output() abilityUpdated = new EventEmitter<Ability_for>();
  @Output() abilityDeleted = new EventEmitter<void>();
  @Output() abilityExported = new EventEmitter<Ability>();

  editAbility(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      data: { type: 'Prova', editItem: this.ability },
      width: '860px',
      maxWidth: '92vw'
    });

    dialogRef.afterClosed().subscribe((editedAbility: Ability | undefined) => {
      if (!editedAbility) {
        return;
      }

      const merged = this.mergeEditedAbility(editedAbility, this.ability);
      this.abilityUpdated.emit(merged);
    });
  }

  applyOutcome(outcome: AbilityOutcome): void {
    if (this.ability.tested && !this.ability.ripetibile) {
      return;
    }

    this.abilityUpdated.emit({
      ...this.ability,
      tested: true,
      result: outcome
    });
  }

  resetOutcome(): void {
    if (!this.ability.ripetibile) {
      return;
    }

    const resetAbility: Ability_for = {
      ...this.ability,
      tested: false
    };
    delete resetAbility.result;

    this.abilityUpdated.emit(resetAbility);
  }

  canInteract(): boolean {
    return !this.ability.tested || !!this.ability.ripetibile;
  }

  getCharColor(charName: string): string {
    return CharacteristicsColors[charName.toLowerCase() as Characteristics] || '#666';
  }

  getOutcomeCards(): OutcomeCard[] {
    const cards: OutcomeCard[] = [];

    if (this.ability.successo) {
      cards.push({ key: 'successo', label: 'Successo', cssClass: 'success', award: this.ability.successo });
    }
    if (this.ability.fallimento) {
      cards.push({ key: 'fallimento', label: 'Fallimento', cssClass: 'failure', award: this.ability.fallimento });
    }
    if (this.ability.successoCritico) {
      cards.push({
        key: 'successoCritico',
        label: 'Successo Critico',
        cssClass: 'crit-success',
        award: this.ability.successoCritico
      });
    }
    if (this.ability.fallimentoCritico) {
      cards.push({
        key: 'fallimentoCritico',
        label: 'Fallimento Critico',
        cssClass: 'crit-failure',
        award: this.ability.fallimentoCritico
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

  onDelete(): void {
    this.abilityDeleted.emit();
  }

  onExport(): void {
    const { tested, result, locallyCreated, exported, ...cleanAbility } = this.ability as any;
    this.abilityExported.emit(cleanAbility as Ability);
  }

  canExport(): boolean {
    return !!this.ability.locallyCreated && !this.ability.exported;
  }

  private mergeEditedAbility(editedAbility: Ability, currentAbility: Ability_for): Ability_for {
    const merged: Ability_for = {
      ...editedAbility,
      tested: currentAbility.tested
    };

    if (currentAbility.result && this.outcomeExists(merged, currentAbility.result)) {
      merged.result = currentAbility.result;
      return merged;
    }

    if (currentAbility.tested && currentAbility.result) {
      // If the selected outcome was removed during edit, reset the local test state for consistency.
      merged.tested = false;
    }

    return merged;
  }

  private outcomeExists(ability: Ability_for, outcome: AbilityOutcome): boolean {
    return !!ability[outcome];
  }
}
