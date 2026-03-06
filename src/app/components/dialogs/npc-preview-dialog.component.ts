import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';
import { take } from 'rxjs';
import { NPC } from '../../interfaces/npc';
import { NpcAccordionComponent } from '../npc-accordion/npc-accordion.component';
import * as AdventureActions from '../../store/adventure/adventure.actions';
import { selectNpcs } from '../../store/adventure/adventure.selectors';

@Component({
  selector: 'app-npc-preview-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    NpcAccordionComponent
  ],
  templateUrl: './npc-preview-dialog.component.html',
  styleUrl: './npc-preview-dialog.component.scss'
})
export class NpcPreviewDialogComponent implements OnInit {
  private store = inject(Store);
  private dialogRef = inject(MatDialogRef<NpcPreviewDialogComponent>);
  private data = inject<{ npc: NPC }>(MAT_DIALOG_DATA);

  npc!: NPC;

  ngOnInit(): void {
    this.npc = { ...this.data.npc };
  }

  onNpcUpdated(updatedNpc: NPC): void {
    // Update local copy so the UI reflects the change immediately
    this.npc = updatedNpc;
    // Persist changes to the source NPC entity in the store
    this.store.select(selectNpcs).pipe(take(1)).subscribe(npcs => {
      const updated = npcs.map(n => n.id === updatedNpc.id ? updatedNpc : n);
      this.store.dispatch(AdventureActions.updateNpcs({ npcs: updated }));
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}