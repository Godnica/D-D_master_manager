import { Component, DestroyRef, Inject, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Store } from '@ngrx/store';
import { selectAchievements, selectBonusMalus } from '../../store/adventure/adventure.selectors';
import { Achievement } from '../../interfaces/achievement';
import { Ability, Ability_for } from '../../interfaces/abilities';
import { Award } from '../../interfaces/award';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { Observable } from 'rxjs';
import { Skills, Characteristics, SkillsToCharacteristics, CharacteristicsColors } from '../../constants/characteristics';
import { AwardComponent } from '../award/award.component';
import { ImportAbilitiesDialogComponent } from './import-abilities-dialog.component';
import { mergeAbilitiesById, toAbilityFor } from '../../utils/npc-abilities.utils';

type OutcomeField = 'successo' | 'fallimento' | 'successoCritico' | 'fallimentoCritico';
type OutcomeToggleField = 'useSuccesso' | 'useFallimento' | 'useSuccessoCritico' | 'useFallimentoCritico';

const OUTCOME_FIELDS: OutcomeField[] = ['successo', 'fallimento', 'successoCritico', 'fallimentoCritico'];
const OUTCOME_TOGGLE_MAP: Record<OutcomeField, OutcomeToggleField> = {
  successo: 'useSuccesso',
  fallimento: 'useFallimento',
  successoCritico: 'useSuccessoCritico',
  fallimentoCritico: 'useFallimentoCritico'
};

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
    MatIconModule,
    AwardComponent
  ],
  templateUrl: './item-dialog.component.html',
  styleUrl: './item-dialog.component.scss'
})
export class ItemDialogComponent {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private dialogRef = inject(MatDialogRef<ItemDialogComponent>);
  private dialog = inject(MatDialog);
  private store = inject(Store);
  public form: FormGroup;

  skillsList = Object.values(Skills);
  achievements$: Observable<Achievement[]> = this.store.select(selectAchievements);
  bonusMalus$: Observable<BonusMalus[]> = this.store.select(selectBonusMalus);

  constructor(@Inject(MAT_DIALOG_DATA) public data: { type: string, editItem?: any }) {
    this.form = this.createForm();
    if (this.data.editItem && this.data.type !== 'Prova') {
      this.form.patchValue(this.data.editItem);
    }

    if (this.isAbilityCarrierType()) {
      const control = this.form.get('abilities');
      const normalized = ((control?.value || []) as (Ability | Ability_for)[]).map(toAbilityFor);
      control?.setValue(normalized);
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
      const editItem = this.data.editItem || {};
      return this.fb.group({
        ...baseForm,
        player: [editItem.player || '', Validators.required],
        level: [editItem.level ?? 1, [Validators.required, Validators.min(1)]],
        achievements: [editItem.achievements || []],
        roomId: [editItem.roomId || '']
      });
    } else if (this.data.type === 'Prova') {
      const editItem = this.data.editItem || {};
      const form = this.fb.group({
        ...baseForm,
        id: [editItem.id || ''],
        name: [editItem.name || '', Validators.required],
        description: [editItem.description || '', Validators.required],
        skill: [editItem.skill || null, Validators.required],
        cd: [editItem.cd ?? 10, [Validators.required, Validators.min(0)]],
        ripetibile: [editItem.ripetibile ?? false],
        mantieni10: [editItem.mantieni10 ?? false],
        successo: this.createAwardGroup(editItem.successo),
        fallimento: this.createAwardGroup(editItem.fallimento),
        successoCritico: this.createAwardGroup(editItem.successoCritico),
        fallimentoCritico: this.createAwardGroup(editItem.fallimentoCritico),
        useSuccesso: [!!this.normalizeAward(editItem.successo)],
        useFallimento: [!!this.normalizeAward(editItem.fallimento)],
        useSuccessoCritico: [!!this.normalizeAward(editItem.successoCritico)],
        useFallimentoCritico: [!!this.normalizeAward(editItem.fallimentoCritico)],
        requiredAchievements: [editItem.requiredAchievements || []],
        assignedBonusMalus: [editItem.assignedBonusMalus || editItem.bonusMalus || []]
      });

      for (const outcome of OUTCOME_FIELDS) {
        this.bindOutcomeToggle(form, outcome, OUTCOME_TOGGLE_MAP[outcome]);
      }

      return form;
    } else if (this.data.type === 'Png') {
      const editItem = this.data.editItem || {};
      return this.fb.group({
        ...baseForm,
        id: [editItem.id || ''],
        description: [editItem.description || '', Validators.required],
        image: [editItem.image || ''],
        roomId: [editItem.roomId || ''],
        abilities: [editItem.abilities || []]
      });
    } else if (this.data.type === 'Item') {
      const editItem = this.data.editItem || {};
      return this.fb.group({
        ...baseForm,
        id: [editItem.id || ''],
        description: [editItem.description || '', Validators.required],
        trap: [editItem.trap ?? false],
        abilities: [editItem.abilities || []]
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
      const result = { ...this.form.getRawValue() } as any;
      if (this.data.type === 'Achievement' || this.data.type === 'BonusMalus' || this.isAbilityCarrierType()) {
        if (!result.id) {
          const prefixes: Record<string, string> = {
            'Achievement': 'ach_',
            'BonusMalus': 'bm_',
            'Png': 'npc_',
            'Item': 'itm_'
          };
          const prefix = prefixes[this.data.type] || 'item_';
          result.id = prefix + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
        }
      } else if (this.data.type === 'Prova') {
        if (!result.id) {
          result.id = 'ab_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
        }

        for (const outcome of OUTCOME_FIELDS) {
          const toggleField = OUTCOME_TOGGLE_MAP[outcome];
          if (result[toggleField]) {
            const normalizedAward = this.normalizeAward(result[outcome]);
            if (normalizedAward) {
              result[outcome] = normalizedAward;
            } else {
              delete result[outcome];
            }
          } else {
            delete result[outcome];
          }
          delete result[toggleField];
        }

        if (!result.requiredAchievements?.length) {
          delete result.requiredAchievements;
        }
        if (!result.assignedBonusMalus?.length) {
          delete result.assignedBonusMalus;
        }

        result.characteristic = SkillsToCharacteristics[result.skill as Skills];
      }
      this.dialogRef.close(result);
    }
  }

  getPngAbilities(): Ability_for[] {
    const abilities = this.form.get('abilities')?.value;
    return Array.isArray(abilities) ? abilities : [];
  }

  isAbilityCarrierType(): boolean {
    return this.data.type === 'Png' || this.data.type === 'Item';
  }

  getAbilityCarrierLabel(): string {
    return this.data.type === 'Item' ? 'Oggetto' : 'PNG';
  }

  getAbilityCarrierArticleLabel(): string {
    return this.data.type === 'Item' ? 'dell\'oggetto' : 'del PNG';
  }

  openAbilityImportDialog(strategy: 'merge' | 'replace'): void {
    const currentAbilities = this.getPngAbilities();
    const dialogRef = this.dialog.open(ImportAbilitiesDialogComponent, {
      width: '900px',
      maxWidth: '94vw',
      data: {
        selectedAbilityIds: currentAbilities.map(ability => ability.id)
      }
    });

    dialogRef.afterClosed().subscribe((selectedAbilities: Ability[] | undefined) => {
      if (!selectedAbilities?.length) {
        return;
      }

      const merged = mergeAbilitiesById(currentAbilities, selectedAbilities, strategy);
      this.form.get('abilities')?.setValue(merged);
      this.form.markAsDirty();
    });
  }

  removePngAbility(abilityId: string): void {
    const updated = this.getPngAbilities().filter(ability => ability.id !== abilityId);
    this.form.get('abilities')?.setValue(updated);
    this.form.markAsDirty();
  }

  onPngImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      input.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.form.get('image')?.setValue(reader.result as string);
      this.form.markAsDirty();
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  clearPngImage(): void {
    this.form.get('image')?.setValue('');
    this.form.markAsDirty();
  }

  getPngImagePreview(): string {
    const value = this.form.get('image')?.value;
    return typeof value === 'string' ? value : '';
  }

  getOutcomeForm(outcome: OutcomeField): FormGroup {
    return this.form.get(outcome) as FormGroup;
  }

  enableOutcome(outcome: OutcomeField): void {
    this.form.get(OUTCOME_TOGGLE_MAP[outcome])?.setValue(true);
  }

  disableOutcome(outcome: OutcomeField): void {
    this.form.get(OUTCOME_TOGGLE_MAP[outcome])?.setValue(false);
  }

  isOutcomeEnabled(outcome: OutcomeField): boolean {
    return !!this.form.get(OUTCOME_TOGGLE_MAP[outcome])?.value;
  }

  private bindOutcomeToggle(form: FormGroup, outcome: OutcomeField, toggle: OutcomeToggleField): void {
    const awardGroup = form.get(outcome) as FormGroup;
    const toggleControl = form.get(toggle);

    if (!toggleControl?.value) {
      awardGroup.disable({ emitEvent: false });
    }

    toggleControl?.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((isEnabled: boolean) => {
        if (isEnabled) {
          awardGroup.enable({ emitEvent: false });
          return;
        }

        awardGroup.reset({
          description: '',
          rewardedAchievements: [],
          rewardedBonusMalus: []
        }, { emitEvent: false });
        awardGroup.disable({ emitEvent: false });
      });
  }

  private createAwardGroup(initialValue: Award | string | null | undefined): FormGroup {
    const normalized = this.normalizeAward(initialValue);
    return this.fb.group({
      description: [normalized?.description || '', Validators.required],
      rewardedAchievements: [normalized?.rewardedAchievements || []],
      rewardedBonusMalus: [normalized?.rewardedBonusMalus || []]
    });
  }

  private normalizeAward(value: Award | string | null | undefined): Award | null {
    if (!value) {
      return null;
    }

    if (typeof value === 'string') {
      const description = value.trim();
      return description ? { description } : null;
    }

    const description = (value.description || '').trim();
    const rewardedAchievements = value.rewardedAchievements || value.rewardedAchivement || [];
    const rewardedBonusMalus = value.rewardedBonusMalus || [];

    if (!description && rewardedAchievements.length === 0 && rewardedBonusMalus.length === 0) {
      return null;
    }

    const normalized: Award = { description };
    if (rewardedAchievements.length > 0) {
      normalized.rewardedAchievements = rewardedAchievements;
    }
    if (rewardedBonusMalus.length > 0) {
      normalized.rewardedBonusMalus = rewardedBonusMalus;
    }
    return normalized;
  }
}
