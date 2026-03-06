import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { NPC } from '../../interfaces/npc';

@Component({
  selector: 'app-npc-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './npc-form.component.html',
  styleUrl: './npc-form.component.scss'
})
export class NpcFormComponent implements OnInit {
  private fb = inject(FormBuilder);

  @Input() editNpc?: NPC;
  @Output() saved = new EventEmitter<NPC>();
  @Output() cancelled = new EventEmitter<void>();

  form!: FormGroup;

  get isEditing(): boolean {
    return !!this.editNpc;
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.editNpc?.name || '', Validators.required],
      description: [this.editNpc?.description || '', Validators.required],
      image: [this.editNpc?.image || '']
    });
  }

  getImagePreview(): string {
    return this.form.get('image')?.value || '';
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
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

  clearImage(): void {
    this.form.get('image')?.setValue('');
    this.form.markAsDirty();
  }

  onSave(): void {
    if (!this.form.valid) return;
    const raw = this.form.getRawValue();
    const id = this.editNpc?.id || ('npc_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5));
    const npc: NPC = {
      id,
      name: raw.name,
      description: raw.description,
      image: raw.image || undefined,
      abilities: this.editNpc?.abilities || [],
      roomId: this.editNpc?.roomId || ''
    };
    this.saved.emit(npc);
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
