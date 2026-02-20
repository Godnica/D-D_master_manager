import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectAbilities } from '../../store/adventure/adventure.selectors';
import { Ability } from '../../interfaces/abilities';
import { Characteristics, CharacteristicsColors } from '../../constants/characteristics';
import { AwardComponent } from '../award/award.component';

export interface ImportAbilitiesDialogData {
  selectedAbilityIds?: string[];
}

@Component({
  selector: 'app-import-abilities-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule,
    MatCheckboxModule,
    AwardComponent
  ],
  templateUrl: './import-abilities-dialog.component.html',
  styleUrl: './import-abilities-dialog.component.scss'
})
export class ImportAbilitiesDialogComponent {
  private dialogRef = inject(MatDialogRef<ImportAbilitiesDialogComponent>);
  private store = inject(Store);

  abilities$: Observable<Ability[]> = this.store.select(selectAbilities);
  selectedAbilityIds = new Set<string>();

  constructor(@Inject(MAT_DIALOG_DATA) public data: ImportAbilitiesDialogData) {
    for (const abilityId of data.selectedAbilityIds || []) {
      this.selectedAbilityIds.add(abilityId);
    }
  }

  getCharColor(charName: string): string {
    return CharacteristicsColors[charName.toLowerCase() as Characteristics] || '#666';
  }

  toggleSelection(abilityId: string, isChecked: boolean): void {
    if (isChecked) {
      this.selectedAbilityIds.add(abilityId);
      return;
    }

    this.selectedAbilityIds.delete(abilityId);
  }

  isSelected(abilityId: string): boolean {
    return this.selectedAbilityIds.has(abilityId);
  }

  selectAll(abilities: Ability[]): void {
    this.selectedAbilityIds = new Set(abilities.map(ability => ability.id));
  }

  clearSelection(): void {
    this.selectedAbilityIds.clear();
  }

  save(abilities: Ability[]): void {
    const selected = abilities.filter(ability => this.selectedAbilityIds.has(ability.id));
    this.dialogRef.close(selected);
  }
}
