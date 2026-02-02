import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Difficulty } from '../../models/dnd-object.model';

@Component({
    selector: 'app-create-adventure-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule
    ],
    templateUrl: './create-adventure-dialog.component.html',
    styleUrl: './create-adventure-dialog.component.scss'
})
export class CreateAdventureDialogComponent {
    private fb = inject(FormBuilder);
    private dialogRef = inject(MatDialogRef<CreateAdventureDialogComponent>);

    adventureForm: FormGroup;
    difficulties = Object.values(Difficulty);

    constructor() {
        this.adventureForm = this.fb.group({
            title: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', [Validators.required, Validators.minLength(10)]],
            difficulty: [Difficulty.MEDIUM, Validators.required],
            numberOfPlayers: [4, [Validators.required, Validators.min(1), Validators.max(10)]]
        });
    }

    onCancel(): void {
        this.dialogRef.close();
    }

    onSubmit(): void {
        if (this.adventureForm.valid) {
            this.dialogRef.close(this.adventureForm.value);
        }
    }
}
