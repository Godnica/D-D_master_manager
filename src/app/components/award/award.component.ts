import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Achievement } from '../../interfaces/achievement';
import { Award } from '../../interfaces/award';
import { BonusMalus } from '../../interfaces/bonus-malus';

@Component({
  selector: 'app-award',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule
  ],
  templateUrl: './award.component.html',
  styleUrl: './award.component.scss'
})
export class AwardComponent implements OnChanges {
  @Input() title = '';
  @Input() editable = false;
  @Input() award: Award | string | null | undefined = null;
  @Input() formGroup?: FormGroup;
  @Input() achievements: Achievement[] = [];
  @Input() bonusMalus: BonusMalus[] = [];

  showRewardedAchievements = false;
  showRewardedBonusMalus = false;

  ngOnChanges(_changes: SimpleChanges): void {
    if (this.editable && this.formGroup) {
      this.showRewardedAchievements = this.getArrayValue('rewardedAchievements').length > 0;
      this.showRewardedBonusMalus = this.getArrayValue('rewardedBonusMalus').length > 0;
    }
  }

  addRewardedAchievements(): void {
    this.showRewardedAchievements = true;
  }

  addRewardedBonusMalus(): void {
    this.showRewardedBonusMalus = true;
  }

  removeRewardedAchievements(): void {
    this.showRewardedAchievements = false;
    this.formGroup?.get('rewardedAchievements')?.setValue([]);
  }

  removeRewardedBonusMalus(): void {
    this.showRewardedBonusMalus = false;
    this.formGroup?.get('rewardedBonusMalus')?.setValue([]);
  }

  compareById(o1: { id: string } | null, o2: { id: string } | null): boolean {
    return o1 && o2 ? o1.id === o2.id : o1 === o2;
  }

  hasDisplayContent(): boolean {
    const normalized = this.normalizedAward;
    return !!normalized && (
      !!normalized.description ||
      (normalized.rewardedAchievements?.length || 0) > 0 ||
      (normalized.rewardedBonusMalus?.length || 0) > 0
    );
  }

  get normalizedAward(): Award | null {
    if (!this.award) {
      return null;
    }

    if (typeof this.award === 'string') {
      const description = this.award.trim();
      return description ? { description } : null;
    }

    const description = (this.award.description || '').trim();
    const rewardedAchievements = this.award.rewardedAchievements || this.award.rewardedAchivement || [];
    const rewardedBonusMalus = this.award.rewardedBonusMalus || [];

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

  private getArrayValue(controlName: string): unknown[] {
    const control: AbstractControl | null = this.formGroup?.get(controlName) || null;
    return Array.isArray(control?.value) ? control!.value : [];
  }
}
