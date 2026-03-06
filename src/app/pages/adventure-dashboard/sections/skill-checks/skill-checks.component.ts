import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { selectAbilities } from '../../../../store/adventure/adventure.selectors';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { Ability } from '../../../../interfaces/abilities';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';
import { Observable, take } from 'rxjs';
import { Characteristics, CharacteristicsColors } from '../../../../constants/characteristics';
import { AwardComponent } from '../../../../components/award/award.component';
import { AbilityFormComponent } from '../../../../components/ability-form/ability-form.component';
import { AbilityDbService } from '../../../../services/ability-db.service';
import { AuthService } from '../../../../services/auth.service';

@Component({
  selector: 'app-skill-checks',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatChipsModule,
    MatExpansionModule,
    MatSnackBarModule,
    AwardComponent,
    AbilityFormComponent
  ],
  templateUrl: './skill-checks.component.html',
  styleUrl: './skill-checks.component.scss'
})
export class SkillChecksComponent {
  private store = inject(Store);
  private dialog = inject(MatDialog);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private abilityDbService = inject(AbilityDbService);
  private snackBar = inject(MatSnackBar);

  abilities$: Observable<Ability[]> = this.store.select(selectAbilities);

  showForm = false;
  formAbility: Ability | null = null;
  editingIndex: number | null = null;

  getCharColor(charName: string): string {
    return CharacteristicsColors[charName.toLowerCase() as Characteristics] || '#666';
  }

  getAbilityBonusMalus(ability: Ability) {
    return ability.assignedBonusMalus || [];
  }

  addItem(): void {
    this.formAbility = null;
    this.editingIndex = null;
    this.showForm = true;
  }

  editItem(item: Ability, index: number): void {
    this.formAbility = item;
    this.editingIndex = index;
    this.showForm = true;
  }

  onFormSaved(ability: Ability): void {
    this.abilities$.pipe(take(1)).subscribe(current => {
      let updated: Ability[];
      if (this.editingIndex !== null) {
        updated = [...current];
        updated[this.editingIndex] = ability;
      } else {
        updated = [...current, ability];
      }
      this.persistAbilityChanges(current, updated);
    });
    this.showForm = false;
    this.formAbility = null;
    this.editingIndex = null;
  }

  onFormCancelled(): void {
    this.showForm = false;
    this.formAbility = null;
    this.editingIndex = null;
  }

  deleteItem(index: number) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Prova',
        message: 'Sei sicuro di voler eliminare questa prova di abilità?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.abilities$.pipe(take(1)).subscribe(current => {
          const updated = [...current];
          updated.splice(index, 1);
          this.persistAbilityChanges(current, updated);
        });
      }
    });
  }

  private persistAbilityChanges(previous: Ability[], updated: Ability[]): void {
    this.store.dispatch(AdventureActions.updateAbilities({
      abilities: updated
    }));

    const user = this.authService.getCurrentUser();
    const adventureId = this.getAdventureId();

    if (!user || !adventureId) {
      this.store.dispatch(AdventureActions.updateAbilities({
        abilities: previous
      }));
      this.snackBar.open('Impossibile salvare: sessione o avventura non valide.', 'Chiudi', { duration: 3500 });
      return;
    }

    this.abilityDbService.saveAbilities(user.uid, adventureId, updated).catch(error => {
      console.error('Error saving abilities:', error);
      this.store.dispatch(AdventureActions.updateAbilities({
        abilities: previous
      }));
      this.snackBar.open('Errore durante il salvataggio delle abilità. Modifiche annullate.', 'Chiudi', { duration: 3500 });
    });
  }

  private getAdventureId(): string | null {
    return this.route.parent?.snapshot.paramMap.get('id') || this.route.snapshot.paramMap.get('id');
  }
}
