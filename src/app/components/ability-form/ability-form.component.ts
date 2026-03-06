import { Component, DestroyRef, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { Store } from '@ngrx/store';
import { selectAchievements, selectBonusMalus } from '../../store/adventure/adventure.selectors';
import { Achievement } from '../../interfaces/achievement';
import { Ability } from '../../interfaces/abilities';
import { Award } from '../../interfaces/award';
import { BonusMalus } from '../../interfaces/bonus-malus';
import { Observable } from 'rxjs';
import { Skills, Characteristics, SkillsToCharacteristics, CharacteristicsColors } from '../../constants/characteristics';
import { AwardComponent } from '../award/award.component';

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
  selector: 'app-ability-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatIconModule,
    MatDividerModule,
    AwardComponent
  ],
  templateUrl: './ability-form.component.html',
  styleUrl: './ability-form.component.scss'
})
export class AbilityFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private destroyRef = inject(DestroyRef);
  private store = inject(Store);

  @Input() editAbility?: Ability;
  @Output() saved = new EventEmitter<Ability>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;
  skillsList = Object.values(Skills);
  achievements$: Observable<Achievement[]> = this.store.select(selectAchievements);
  bonusMalus$: Observable<BonusMalus[]> = this.store.select(selectBonusMalus);

  ngOnInit(): void {
    this.form = this.buildForm(this.editAbility);
  }

  get isEditing(): boolean {
    return !!this.editAbility;
  }

  compareById(o1: any, o2: any): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  getCharacteristicForSkill(skill: Skills): string {
    return SkillsToCharacteristics[skill] || '';
  }

  getCharacteristicColorForSkill(skill: Skills): string {
    const char = SkillsToCharacteristics[skill];
    return char ? (CharacteristicsColors[char] || '#666') : '#666';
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

  onSave(): void {
    if (!this.form.valid) return;

    const raw = { ...this.form.getRawValue() } as any;

    if (!raw.id) {
      raw.id = 'ab_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
    }

    for (const outcome of OUTCOME_FIELDS) {
      const toggleField = OUTCOME_TOGGLE_MAP[outcome];
      if (raw[toggleField]) {
        const normalized = this.normalizeAward(raw[outcome]);
        if (normalized) {
          raw[outcome] = normalized;
        } else {
          delete raw[outcome];
        }
      } else {
        delete raw[outcome];
      }
      delete raw[toggleField];
    }

    if (!raw.requiredAchievements?.length) delete raw.requiredAchievements;
    if (!raw.assignedBonusMalus?.length) delete raw.assignedBonusMalus;

    raw.characteristic = SkillsToCharacteristics[raw.skill as Skills];

    this.saved.emit(raw as Ability);
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  private buildForm(editItem?: Ability): FormGroup {
    const form = this.fb.group({
      id: [editItem?.id || ''],
      name: [editItem?.name || '', Validators.required],
      description: [editItem?.description || '', Validators.required],
      skill: [editItem?.skill || null, Validators.required],
      cd: [editItem?.cd ?? 10, [Validators.required, Validators.min(0)]],
      ripetibile: [editItem?.ripetibile ?? false],
      mantieni10: [editItem?.mantieni10 ?? false],
      successo: this.createAwardGroup(editItem?.successo),
      fallimento: this.createAwardGroup(editItem?.fallimento),
      successoCritico: this.createAwardGroup(editItem?.successoCritico),
      fallimentoCritico: this.createAwardGroup(editItem?.fallimentoCritico),
      useSuccesso: [!!this.normalizeAward(editItem?.successo)],
      useFallimento: [!!this.normalizeAward(editItem?.fallimento)],
      useSuccessoCritico: [!!this.normalizeAward(editItem?.successoCritico)],
      useFallimentoCritico: [!!this.normalizeAward(editItem?.fallimentoCritico)],
      requiredAchievements: [editItem?.requiredAchievements || []],
      assignedBonusMalus: [editItem?.assignedBonusMalus || []]
    });

    for (const outcome of OUTCOME_FIELDS) {
      this.bindOutcomeToggle(form, outcome, OUTCOME_TOGGLE_MAP[outcome]);
    }

    return form;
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
        awardGroup.reset(
          { description: '', rewardedAchievements: [], rewardedBonusMalus: [] },
          { emitEvent: false }
        );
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
    if (!value) return null;
    if (typeof value === 'string') {
      const d = value.trim();
      return d ? { description: d } : null;
    }
    const description = (value.description || '').trim();
    const rewardedAchievements = value.rewardedAchievements || (value as any).rewardedAchivement || [];
    const rewardedBonusMalus = value.rewardedBonusMalus || [];
    if (!description && rewardedAchievements.length === 0 && rewardedBonusMalus.length === 0) return null;
    const normalized: Award = { description };
    if (rewardedAchievements.length > 0) normalized.rewardedAchievements = rewardedAchievements;
    if (rewardedBonusMalus.length > 0) normalized.rewardedBonusMalus = rewardedBonusMalus;
    return normalized;
  }
}
