import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDividerModule } from '@angular/material/divider';
import { AdventureItem } from '../../interfaces/item';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatDividerModule
  ],
  templateUrl: './item-form.component.html',
  styleUrl: './item-form.component.scss'
})
export class ItemFormComponent implements OnInit {
  private fb = inject(FormBuilder);

  @Input() editItem?: AdventureItem;
  @Output() saved = new EventEmitter<AdventureItem>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;

  get isEditing(): boolean {
    return !!this.editItem;
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.editItem?.name || '', Validators.required],
      description: [this.editItem?.description || '', Validators.required],
      trap: [this.editItem?.trap ?? false]
    });
  }

  onSave(): void {
    if (!this.form.valid) return;
    const raw = this.form.getRawValue();
    const id = this.editItem?.id || ('itm_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5));
    const item: AdventureItem = {
      id,
      name: raw.name,
      description: raw.description,
      trap: raw.trap || undefined,
      abilities: this.editItem?.abilities || []
    };
    this.saved.emit(item);
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
