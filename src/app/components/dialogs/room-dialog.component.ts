import { Component, Inject, Optional, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Room } from '../../interfaces/rooms';

export interface RoomDialogData {
  editItem?: Room;
}

@Component({
  selector: 'app-room-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './room-dialog.component.html',
  styleUrl: './room-dialog.component.scss'
})
export class RoomDialogComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<RoomDialogComponent>);

  form: FormGroup;
  public data: RoomDialogData;

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) data: RoomDialogData | null) {
    this.data = data ?? {};
    const room = this.data.editItem;
    this.form = this.fb.group({
      id: [room?.id || ''],
      name: [room?.name || '', Validators.required],
      description: [room?.description || '', Validators.required]
    });
  }

  onSave(): void {
    if (this.form.invalid) {
      return;
    }

    const raw = this.form.getRawValue();
    const id = raw.id || 'room_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

    const room: Room = {
      id,
      name: raw.name,
      description: raw.description,
      abilities: this.data.editItem?.abilities || [],
      npgs: this.data.editItem?.npgs || [],
      items: this.data.editItem?.items || [],
      connections: this.data.editItem?.connections || [],
      pgs: this.data.editItem?.pgs || [],
      dungeonId: this.data.editItem?.dungeonId || ''
    };

    this.dialogRef.close(room);
  }
}
