import { Component, Inject, Optional, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Dungeon } from '../../interfaces/rooms';

export interface DungeonDialogData {
  editItem?: Dungeon;
}

@Component({
  selector: 'app-dungeon-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './dungeon-dialog.component.html',
  styleUrl: './dungeon-dialog.component.scss'
})
export class DungeonDialogComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<DungeonDialogComponent>);

  form: FormGroup;
  public data: DungeonDialogData;

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) data: DungeonDialogData | null) {
    this.data = data ?? {};
    const dungeon = this.data.editItem;
    this.form = this.fb.group({
      id: [dungeon?.id || ''],
      name: [dungeon?.name || '', Validators.required],
      description: [dungeon?.description || '', Validators.required]
    });
  }

  onSave(): void {
    if (this.form.invalid) {
      return;
    }

    const raw = this.form.getRawValue();
    const dungeon: Dungeon = {
      id: raw.id || 'dng_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: raw.name,
      description: raw.description
    };

    this.dialogRef.close(dungeon);
  }
}
