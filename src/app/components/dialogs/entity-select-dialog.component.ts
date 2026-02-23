import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';

export interface EntitySelectOption {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  selectedRoomName?: string;
}

export interface EntitySelectDialogData {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  options: EntitySelectOption[];
  selectedIds?: string[];
}

@Component({
  selector: 'app-entity-select-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatCheckboxModule,
    MatListModule,
    MatChipsModule
  ],
  templateUrl: './entity-select-dialog.component.html',
  styleUrl: './entity-select-dialog.component.scss'
})
export class EntitySelectDialogComponent {
  selectedIds = new Set<string>();

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: EntitySelectDialogData,
    private dialogRef: MatDialogRef<EntitySelectDialogComponent>
  ) {
    for (const id of data.selectedIds || []) {
      this.selectedIds.add(id);
    }
  }

  toggle(id: string, checked: boolean): void {
    if (checked) {
      this.selectedIds.add(id);
      return;
    }
    this.selectedIds.delete(id);
  }

  isSelected(id: string): boolean {
    return this.selectedIds.has(id);
  }

  save(): void {
    this.dialogRef.close(Array.from(this.selectedIds));
  }
}
