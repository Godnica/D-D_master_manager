import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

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
        MatSelectModule
    ],
    template: `
    <h2 mat-dialog-title>{{ data.editItem ? 'Modifica' : 'Aggiungi' }} {{ data.type }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="item-form">
        <mat-form-field appearance="outline">
          <mat-label>Nome</mat-label>
          <input matInput formControlName="name" placeholder="Nome dell'elemento">
        </mat-form-field>

        <ng-container [ngSwitch]="data.type">
          <ng-container *ngSwitchCase="'Nota'">
            <mat-form-field appearance="outline">
              <mat-label>Contenuto</mat-label>
              <textarea matInput formControlName="content" rows="4"></textarea>
            </mat-form-field>
          </ng-container>

          <ng-container *ngSwitchCase="'Badge'">
            <mat-form-field appearance="outline">
              <mat-label>Descrizione</mat-label>
              <textarea matInput formControlName="description"></textarea>
            </mat-form-field>
            <div class="row">
              <mat-form-field appearance="outline">
                <mat-label>Valore</mat-label>
                <input matInput type="number" formControlName="value">
              </mat-form-field>
              <mat-form-field appearance="outline">
                <mat-label>Colore</mat-label>
                <input matInput type="color" formControlName="color">
              </mat-form-field>
            </div>
          </ng-container>

          <ng-container *ngSwitchCase="'Pg'">
            <mat-form-field appearance="outline">
              <mat-label>Giocatore</mat-label>
              <input matInput formControlName="player">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Livello</mat-label>
              <input matInput type="number" formControlName="level">
            </mat-form-field>
          </ng-container>
        </ng-container>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Annulla</button>
      <button mat-raised-button color="primary" [disabled]="form.invalid" (click)="onSave()">Salva</button>
    </mat-dialog-actions>
  `,
    styles: [`
    .item-form {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding-top: 8px;
      min-width: 400px;
    }
    .row {
      display: flex;
      gap: 16px;
    }
    mat-form-field {
      width: 100%;
    }
  `]
})
export class ItemDialogComponent {
    private fb = inject(FormBuilder);
    private dialogRef = inject(MatDialogRef<ItemDialogComponent>);
    public form: FormGroup;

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
        } else if (this.data.type === 'Badge') {
            return this.fb.group({
                ...baseForm,
                description: ['', Validators.required],
                value: [0],
                color: ['#3f51b5'],
                icon: ['']
            });
        } else if (this.data.type === 'Pg') {
            return this.fb.group({
                ...baseForm,
                player: ['', Validators.required],
                level: [1, [Validators.required, Validators.min(1)]]
            });
        }

        return this.fb.group(baseForm);
    }

    onCancel(): void {
        this.dialogRef.close();
    }

    onSave(): void {
        if (this.form.valid) {
            this.dialogRef.close(this.form.value);
        }
    }
}
