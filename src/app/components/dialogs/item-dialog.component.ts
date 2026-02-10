import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Store } from '@ngrx/store';
import { selectAchievements, selectAbilities, selectBonusMalus } from '../../store/adventure/adventure.selectors';
import { Achievement } from '../../interfaces/achievement';
import { Ability } from '../../interfaces/abilities';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { Observable } from 'rxjs';
import { Skills, Characteristics, SkillsToCharacteristics, CharacteristicsColors } from '../../constants/characteristics';

@Component({
  selector: 'app-item-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatIconModule
  ],
  templateUrl: './item-dialog.component.html',
  styleUrl: './item-dialog.component.scss'
})
export class ItemDialogComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ItemDialogComponent>);
  private store = inject(Store);
  public form: FormGroup;

  skillsList = Object.values(Skills);
  achievements$: Observable<Achievement[]> = this.store.select(selectAchievements);
  abilities$: Observable<Ability[]> = this.store.select(selectAbilities);
  bonusMalus$: Observable<BonusMalus[]> = this.store.select(selectBonusMalus);

  constructor(@Inject(MAT_DIALOG_DATA) public data: { type: string, editItem?: any }) {
    this.form = this.createForm();
    if (this.data.editItem) {
      this.form.patchValue(this.data.editItem);
    }
  }

  createForm(): FormGroup {
    const baseForm = {
      name: ['', Validators.required]
    };

    if (this.data.type === 'Nota') {
      return this.fb.group({ ...baseForm, content: ['', Validators.required] });
    } else if (this.data.type === 'Achievement') {
      return this.fb.group({
        ...baseForm,
        description: ['', Validators.required],
        id: [this.data.editItem?.id || '']
      });
    } else if (this.data.type === 'BonusMalus') {
      return this.fb.group({
        ...baseForm,
        description: ['', Validators.required],
        type: ['advantage', Validators.required],
        id: [this.data.editItem?.id || '']
      });
    } else if (this.data.type === 'Pg') {
      return this.fb.group({
        ...baseForm,
        player: ['', Validators.required],
        level: [1, [Validators.required, Validators.min(1)]],
        achievements: [[]]
      });
    } else if (this.data.type === 'Prova') {
      return this.fb.group({
        ...baseForm,
        id: [this.data.editItem?.id || ''],
        description: ['', Validators.required],
        skill: [null, Validators.required],
        cd: [10, [Validators.required, Validators.min(0)]],
        ripetibile: [false],
        mantieni10: [false],
        successo: [''],
        fallimento: [''],
        successoCritico: [''],
        fallimentoCritico: [''],
        requiredAchievements: [[]],
        rewardedAchievements: [[]],
        bonusMalus: [[]]
      });
    } else if (this.data.type === 'Png') {
      return this.fb.group({
        ...baseForm,
        description: ['', Validators.required],
        image: [''],
        abilities: [[]]
      });
    }

    return this.fb.group(baseForm);
  }

  compareById(o1: any, o2: any): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  getCharacteristicForSkill(skill: Skills): string {
    return SkillsToCharacteristics[skill] || '';
  }

  getCharacteristicColor(char: Characteristics): string {
    return CharacteristicsColors[char] || '#666';
  }

  getCharacteristicColorForSkill(skill: Skills): string {
    const char = SkillsToCharacteristics[skill];
    return char ? this.getCharacteristicColor(char) : '#666';
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.form.valid) {
      const result = { ...this.form.value };
      if (this.data.type === 'Achievement' || this.data.type === 'BonusMalus' || this.data.type === 'Png') {
        if (!result.id) {
          const prefixes: Record<string, string> = { 'Achievement': 'ach_', 'BonusMalus': 'bm_', 'Png': 'npc_' };
          const prefix = prefixes[this.data.type] || 'item_';
          result.id = prefix + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
        }
      } else if (this.data.type === 'Prova') {
        if (!result.id) {
          result.id = 'ab_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
        }
        result.characteristic = SkillsToCharacteristics[result.skill as Skills];
      }
      this.dialogRef.close(result);
    }
  }
}
