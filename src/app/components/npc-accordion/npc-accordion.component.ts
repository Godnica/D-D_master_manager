import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { Ability, Ability_for } from '../../interfaces/abilities';
import { NPC } from '../../interfaces/npc';
import { mergeAbilitiesById } from '../../utils/npc-abilities.utils';
import { AbilityFormComponent } from '../ability-form/ability-form.component';
import { ImagePreviewDialogComponent } from '../dialogs/image-preview-dialog.component';
import { ImportAbilitiesDialogComponent } from '../dialogs/import-abilities-dialog.component';
import { NpcAbilityPanelComponent } from '../npc-ability-panel/npc-ability-panel.component';

@Component({
  selector: 'app-npc-accordion',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatDialogModule,
    MatExpansionModule,
    MatIconModule,
    NpcAbilityPanelComponent,
    AbilityFormComponent
  ],
  templateUrl: './npc-accordion.component.html',
  styleUrl: './npc-accordion.component.scss'
})
export class NpcAccordionComponent {
  private dialog = inject(MatDialog);

  @Input({ required: true }) npc!: NPC;
  /** When true, hides import/replace/edit/delete actions — used in preview dialogs */
  @Input() readonly = false;
  /** Whether the expansion panel starts open */
  @Input() expanded = false;

  @Output() npcUpdated = new EventEmitter<NPC>();
  @Output() editNpcRequested = new EventEmitter<void>();
  @Output() deleteNpcRequested = new EventEmitter<void>();
  @Output() abilityExported = new EventEmitter<Ability>();
  @Output() npcExported = new EventEmitter<NPC>();

  showCreateAbilityForm = false;

  testedCount(): number {
    return (this.npc.abilities || []).filter(a => a.tested).length;
  }

  openNpcImage(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    if (!this.npc.image) return;
    this.dialog.open(ImagePreviewDialogComponent, {
      width: '92vw',
      maxWidth: '900px',
      data: { imageUrl: this.npc.image, title: this.npc.name }
    });
  }

  importAbilities(strategy: 'merge' | 'replace'): void {
    const dialogRef = this.dialog.open(ImportAbilitiesDialogComponent, {
      width: '900px',
      maxWidth: '94vw',
      data: { selectedAbilityIds: (this.npc.abilities || []).map(a => a.id) }
    });

    dialogRef.afterClosed().subscribe((selected: Ability[] | undefined) => {
      if (!selected?.length) return;
      this.npcUpdated.emit({
        ...this.npc,
        abilities: mergeAbilitiesById(this.npc.abilities || [], selected, strategy)
      });
    });
  }

  onAbilityUpdated(abilityIndex: number, updatedAbility: Ability_for): void {
    const abilities = [...(this.npc.abilities || [])];
    abilities[abilityIndex] = updatedAbility;
    this.npcUpdated.emit({ ...this.npc, abilities });
  }

  onAbilityDeleted(abilityIndex: number): void {
    const abilities = (this.npc.abilities || []).filter((_, i) => i !== abilityIndex);
    this.npcUpdated.emit({ ...this.npc, abilities });
  }

  onAbilityExported(ability: Ability, abilityIndex: number): void {
    const abilities = [...(this.npc.abilities || [])];
    abilities[abilityIndex] = { ...abilities[abilityIndex], exported: true };
    this.npcUpdated.emit({ ...this.npc, abilities });
    this.abilityExported.emit(ability);
  }

  onCreateAbilitySaved(ability: Ability): void {
    const newAbility: Ability_for = {
      ...ability,
      tested: false,
      locallyCreated: true,
      exported: false
    };
    const abilities = [...(this.npc.abilities || []), newAbility];
    this.npcUpdated.emit({ ...this.npc, abilities });
    this.showCreateAbilityForm = false;
  }

  onCreateAbilityCancelled(): void {
    this.showCreateAbilityForm = false;
  }

  onNpcExport(): void {
    const { locallyCreated: _lc, exported: _ex, ...cleanNpc } = this.npc;
    this.npcExported.emit(cleanNpc as NPC);
  }
}
