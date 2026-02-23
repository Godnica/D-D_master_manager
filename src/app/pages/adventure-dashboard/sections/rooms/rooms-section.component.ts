import { CdkDragEnd, DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, DestroyRef, ElementRef, QueryList, ViewChildren, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Store } from '@ngrx/store';
import { combineLatest, Observable, take } from 'rxjs';
import * as AdventureActions from '../../../../store/adventure/adventure.actions';
import { selectAbilities, selectDungeons, selectItems, selectNpcs, selectPgs, selectRooms } from '../../../../store/adventure/adventure.selectors';
import { Room, Dungeon } from '../../../../interfaces/rooms';
import { Ability, Ability_for } from '../../../../interfaces/abilities';
import { NPC } from '../../../../interfaces/npc';
import { Pgs } from '../../../../interfaces/pgs';
import { AdventureItem } from '../../../../interfaces/item';
import { ImportAbilitiesDialogComponent } from '../../../../components/dialogs/import-abilities-dialog.component';
import { EntitySelectDialogComponent, EntitySelectOption } from '../../../../components/dialogs/entity-select-dialog.component';
import { RoomDialogComponent } from '../../../../components/dialogs/room-dialog.component';
import { DungeonDialogComponent } from '../../../../components/dialogs/dungeon-dialog.component';
import { ConfirmDialogComponent } from '../../../../components/dialogs/confirm-dialog.component';
import { NpcAbilityPanelComponent } from '../../../../components/npc-ability-panel/npc-ability-panel.component';
import { ItemDialogComponent } from '../../../../components/dialogs/item-dialog.component';
import { mergeAbilitiesById, mergeItemsById } from '../../../../utils/npc-abilities.utils';

type RoomsVm = {
  rooms: Room[];
  dungeons: Dungeon[];
  npcs: NPC[];
  pgs: Pgs[];
  items: AdventureItem[];
  abilities: Ability[];
};

@Component({
  selector: 'app-rooms-section',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatDialogModule,
    MatExpansionModule,
    MatIconModule,
    MatChipsModule,
    DragDropModule,
    NpcAbilityPanelComponent
  ],
  templateUrl: './rooms-section.component.html',
  styleUrl: './rooms-section.component.scss'
})
export class RoomsSectionComponent implements AfterViewInit {
  private store = inject(Store);
  private dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  @ViewChildren('roomNode') roomNodes!: QueryList<ElementRef<HTMLElement>>;

  rooms$ = this.store.select(selectRooms);
  dungeons$ = this.store.select(selectDungeons);
  npcs$ = this.store.select(selectNpcs);
  pgs$ = this.store.select(selectPgs);
  items$ = this.store.select(selectItems);
  abilities$ = this.store.select(selectAbilities);

  vm$: Observable<RoomsVm> = combineLatest({
    rooms: this.rooms$,
    dungeons: this.dungeons$,
    npcs: this.npcs$,
    pgs: this.pgs$,
    items: this.items$,
    abilities: this.abilities$
  });

  roomPositions: Record<string, { x: number; y: number }> = {};
  private roomNodeElements = new Map<string, HTMLElement>();
  private isProcessingConnection = false;

  constructor() {
    this.rooms$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(rooms => {
        this.ensureRoomPositions(rooms);
      });

  }

  ngAfterViewInit(): void {
    this.refreshRoomNodeMap();
    this.roomNodes.changes
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.refreshRoomNodeMap());
  }

  addRoom(): void {
    const dialogRef = this.dialog.open(RoomDialogComponent, { width: '560px', maxWidth: '92vw' });
    dialogRef.afterClosed().subscribe((room: Room | undefined) => {
      if (!room) {
        return;
      }

      this.vm$.pipe(take(1)).subscribe(vm => {
        const rooms = [...vm.rooms, room];
        this.ensureRoomPositions(rooms);
        this.store.dispatch(AdventureActions.updateRooms({ rooms }));
      });
    });
  }

  editRoom(room: Room, event?: Event): void {
    event?.stopPropagation();
    const dialogRef = this.dialog.open(RoomDialogComponent, {
      width: '560px',
      maxWidth: '92vw',
      data: { editItem: room }
    });

    dialogRef.afterClosed().subscribe((updatedRoom: Room | undefined) => {
      if (!updatedRoom) {
        return;
      }

      this.vm$.pipe(take(1)).subscribe(vm => {
        const rooms = vm.rooms.map(r => (r.id === room.id ? { ...r, ...updatedRoom } : r));
        this.store.dispatch(AdventureActions.updateRooms({ rooms }));
      });
    });
  }

  deleteRoom(room: Room, event?: Event): void {
    event?.stopPropagation();
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Elimina Stanza',
        message: `Sei sicuro di voler eliminare la stanza "${room.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (!result) {
        return;
      }

      this.vm$.pipe(take(1)).subscribe(vm => {
        const rooms = vm.rooms
          .filter(r => r.id !== room.id)
          .map(r => ({
            ...r,
            connections: (r.connections || []).filter(id => id !== room.id),
            dungeonId: r.dungeonId
          }));

        const npcs = vm.npcs.map(npc => (npc.roomId === room.id ? { ...npc, roomId: '' } : npc));
        const pgs = vm.pgs.map(pg => (pg.roomId === room.id ? { ...pg, roomId: '' } : pg));
        const roomsWithSnapshots = this.rebuildRoomAssignments(rooms, npcs, pgs);
        const dungeons = this.pruneDungeons(vm.dungeons, roomsWithSnapshots);

        delete this.roomPositions[room.id];
        this.store.dispatch(AdventureActions.updateNpcs({ npcs }));
        this.store.dispatch(AdventureActions.updatePgs({ pgs }));
        this.store.dispatch(AdventureActions.updateRooms({ rooms: roomsWithSnapshots }));
        this.store.dispatch(AdventureActions.updateDungeons({ dungeons }));
      });
    });
  }

  importRoomAbilities(room: Room, strategy: 'merge' | 'replace', event?: Event): void {
    event?.stopPropagation();
    const dialogRef = this.dialog.open(ImportAbilitiesDialogComponent, {
      width: '900px',
      maxWidth: '94vw',
      data: { selectedAbilityIds: (room.abilities || []).map(a => a.id) }
    });

    dialogRef.afterClosed().subscribe((selected: Ability[] | undefined) => {
      if (!selected?.length) {
        return;
      }

      this.updateRoom(room.id, current => ({
        ...current,
        abilities: mergeAbilitiesById(current.abilities || [], selected, strategy)
      }));
    });
  }

  onRoomAbilityUpdated(roomId: string, abilityIndex: number, updatedAbility: Ability_for): void {
    this.updateRoom(roomId, room => {
      const abilities = [...(room.abilities || [])];
      abilities[abilityIndex] = updatedAbility;
      return { ...room, abilities };
    });
  }

  selectNpcsForRoom(room: Room, event?: Event): void {
    event?.stopPropagation();
    this.vm$.pipe(take(1)).subscribe(vm => {
      const roomById = new Map(vm.rooms.map(r => [r.id, r]));
      const options: EntitySelectOption[] = vm.npcs.map(npc => ({
        id: npc.id,
        title: npc.name,
        subtitle: npc.description,
        selectedRoomName: npc.roomId ? roomById.get(npc.roomId)?.name || 'Stanza sconosciuta' : undefined
      }));

      const dialogRef = this.dialog.open(EntitySelectDialogComponent, {
        width: '760px',
        maxWidth: '94vw',
        data: {
          title: `Associa NPC a "${room.name}"`,
          subtitle: 'Se un NPC è già assegnato a un’altra stanza, verrà spostato automaticamente.',
          actionLabel: 'Salva associazioni',
          options,
          selectedIds: vm.npcs.filter(npc => npc.roomId === room.id).map(npc => npc.id)
        }
      });

      dialogRef.afterClosed().subscribe((selectedIds: string[] | undefined) => {
        if (!selectedIds) {
          return;
        }

        const selectedSet = new Set(selectedIds);
        const updatedNpcs = vm.npcs.map(npc => {
          if (selectedSet.has(npc.id)) {
            return { ...npc, roomId: room.id };
          }
          if (npc.roomId === room.id) {
            return { ...npc, roomId: '' };
          }
          return npc;
        });

        const updatedRooms = this.rebuildRoomAssignments(vm.rooms, updatedNpcs, vm.pgs);
        this.store.dispatch(AdventureActions.updateNpcs({ npcs: updatedNpcs }));
        this.store.dispatch(AdventureActions.updateRooms({ rooms: updatedRooms }));
      });
    });
  }

  selectPgsForRoom(room: Room, event?: Event): void {
    event?.stopPropagation();
    this.vm$.pipe(take(1)).subscribe(vm => {
      const roomById = new Map(vm.rooms.map(r => [r.id, r]));
      const options: EntitySelectOption[] = vm.pgs.map(pg => ({
        id: pg.name,
        title: pg.name,
        subtitle: `Giocatore: ${pg.player} | Livello: ${pg.level}`,
        selectedRoomName: pg.roomId ? roomById.get(pg.roomId)?.name || 'Stanza sconosciuta' : undefined
      }));

      const dialogRef = this.dialog.open(EntitySelectDialogComponent, {
        width: '760px',
        maxWidth: '94vw',
        data: {
          title: `Associa PG a "${room.name}"`,
          subtitle: 'Se un PG è già assegnato a un’altra stanza, verrà spostato automaticamente.',
          actionLabel: 'Salva associazioni',
          options,
          selectedIds: vm.pgs.filter(pg => pg.roomId === room.id).map(pg => pg.name)
        }
      });

      dialogRef.afterClosed().subscribe((selectedIds: string[] | undefined) => {
        if (!selectedIds) {
          return;
        }

        const selectedSet = new Set(selectedIds);
        const updatedPgs = vm.pgs.map(pg => {
          if (selectedSet.has(pg.name)) {
            return { ...pg, roomId: room.id };
          }
          if (pg.roomId === room.id) {
            return { ...pg, roomId: '' };
          }
          return pg;
        });

        const updatedRooms = this.rebuildRoomAssignments(vm.rooms, vm.npcs, updatedPgs);
        this.store.dispatch(AdventureActions.updatePgs({ pgs: updatedPgs }));
        this.store.dispatch(AdventureActions.updateRooms({ rooms: updatedRooms }));
      });
    });
  }

  importRoomItems(room: Room, strategy: 'merge' | 'replace', event?: Event): void {
    event?.stopPropagation();
    this.vm$.pipe(take(1)).subscribe(vm => {
      const options: EntitySelectOption[] = vm.items.map(item => ({
        id: item.id,
        title: item.name,
        subtitle: item.description,
        badge: item.trap ? 'Trappola' : undefined
      }));

      const dialogRef = this.dialog.open(EntitySelectDialogComponent, {
        width: '760px',
        maxWidth: '94vw',
        data: {
          title: `Importa Items in "${room.name}"`,
          subtitle: 'Gli items vengono copiati nella stanza e possono essere modificati localmente.',
          actionLabel: 'Importa selezione',
          options,
          selectedIds: strategy === 'replace' ? [] : (room.items || []).map(item => item.id)
        }
      });

      dialogRef.afterClosed().subscribe((selectedIds: string[] | undefined) => {
        if (!selectedIds) {
          return;
        }

        const selectedItems = vm.items.filter(item => selectedIds.includes(item.id));
        this.updateRoom(room.id, current => ({
          ...current,
          items: mergeItemsById(current.items || [], selectedItems, strategy)
        }));
      });
    });
  }

  editRoomItemCopy(roomId: string, itemId: string, event?: Event): void {
    event?.stopPropagation();
    this.vm$.pipe(take(1)).subscribe(vm => {
      const room = vm.rooms.find(r => r.id === roomId);
      const item = room?.items?.find(i => i.id === itemId);
      if (!room || !item) {
        return;
      }

      const dialogRef = this.dialog.open(ItemDialogComponent, {
        data: { type: 'Item', editItem: item },
        width: '900px',
        maxWidth: '95vw'
      });

      dialogRef.afterClosed().subscribe((updatedItem: AdventureItem | undefined) => {
        if (!updatedItem) {
          return;
        }

        this.updateRoom(roomId, current => ({
          ...current,
          items: (current.items || []).map(existing => (existing.id === itemId ? updatedItem : existing))
        }));
      });
    });
  }

  removeRoomItemCopy(roomId: string, itemId: string, event?: Event): void {
    event?.stopPropagation();
    this.updateRoom(roomId, room => ({
      ...room,
      items: (room.items || []).filter(item => item.id !== itemId)
    }));
  }

  onRoomItemAbilityUpdated(roomId: string, itemId: string, abilityIndex: number, updatedAbility: Ability_for): void {
    this.updateRoom(roomId, room => {
      const items = (room.items || []).map(item => {
        if (item.id !== itemId) {
          return item;
        }
        const abilities = [...(item.abilities || [])];
        abilities[abilityIndex] = updatedAbility;
        return { ...item, abilities };
      });

      return { ...room, items };
    });
  }

  onRoomDragEnded(room: Room, event: CdkDragEnd, vm: RoomsVm): void {
    const pos = event.source.getFreeDragPosition();
    this.roomPositions[room.id] = { x: pos.x, y: pos.y };

    if (this.isProcessingConnection) {
      return;
    }

    const sourceEl = this.roomNodeElements.get(room.id);
    if (!sourceEl) {
      return;
    }

    const sourceRect = sourceEl.getBoundingClientRect();
    const target = vm.rooms.find(candidate => {
      if (candidate.id === room.id) {
        return false;
      }
      const targetEl = this.roomNodeElements.get(candidate.id);
      if (!targetEl) {
        return false;
      }
      return this.rectsOverlap(sourceRect, targetEl.getBoundingClientRect());
    });

    if (!target) {
      return;
    }

    this.handleRoomOverlap(room, target, vm);
  }

  getRoomPosition(roomId: string): { x: number; y: number } {
    return this.roomPositions[roomId] || { x: 0, y: 0 };
  }

  getDungeonName(room: Room, dungeons: Dungeon[]): string | null {
    if (!room.dungeonId) {
      return null;
    }
    return dungeons.find(d => d.id === room.dungeonId)?.name || null;
  }

  getAssignedNpcs(roomId: string, npcs: NPC[]): NPC[] {
    return npcs.filter(npc => npc.roomId === roomId);
  }

  getAssignedPgs(roomId: string, pgs: Pgs[]): Pgs[] {
    return pgs.filter(pg => pg.roomId === roomId);
  }

  getRoomNameById(roomId: string, rooms: Room[]): string {
    return rooms.find(room => room.id === roomId)?.name || roomId;
  }

  trackRoom(_: number, room: Room): string {
    return room.id;
  }

  private updateRoom(roomId: string, updater: (room: Room) => Room): void {
    this.vm$.pipe(take(1)).subscribe(vm => {
      const rooms = vm.rooms.map(room => (room.id === roomId ? updater(room) : room));
      this.store.dispatch(AdventureActions.updateRooms({ rooms }));
    });
  }

  private ensureRoomPositions(rooms: Room[]): void {
    rooms.forEach((room, index) => {
      if (!this.roomPositions[room.id]) {
        // Wide room cards are stacked vertically by default; users can still drag them anywhere.
        this.roomPositions[room.id] = { x: 0, y: index * 560 };
      }
    });
  }

  private refreshRoomNodeMap(): void {
    this.roomNodeElements.clear();
    this.roomNodes?.forEach(ref => {
      const id = ref.nativeElement.dataset['roomId'];
      if (id) {
        this.roomNodeElements.set(id, ref.nativeElement);
      }
    });
  }

  private rectsOverlap(a: DOMRect, b: DOMRect): boolean {
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  }

  private handleRoomOverlap(sourceRoom: Room, targetRoom: Room, vm: RoomsVm): void {
    this.isProcessingConnection = true;

    const existingDungeonId = targetRoom.dungeonId || sourceRoom.dungeonId;
    if (existingDungeonId) {
      this.applyDungeonConnection(sourceRoom.id, targetRoom.id, existingDungeonId, vm);
      this.isProcessingConnection = false;
      return;
    }

    const dialogRef = this.dialog.open(DungeonDialogComponent, {
      width: '560px',
      maxWidth: '92vw'
    });

    dialogRef.afterClosed().subscribe((dungeon: Dungeon | undefined) => {
      if (!dungeon) {
        this.isProcessingConnection = false;
        return;
      }

      const dungeons = [...vm.dungeons, dungeon];
      this.applyDungeonConnection(sourceRoom.id, targetRoom.id, dungeon.id, { ...vm, dungeons });
      this.store.dispatch(AdventureActions.updateDungeons({ dungeons }));
      this.isProcessingConnection = false;
    });
  }

  private applyDungeonConnection(sourceRoomId: string, targetRoomId: string, dungeonId: string, vm: RoomsVm): void {
    const rooms = vm.rooms.map(room => {
      if (room.id !== sourceRoomId && room.id !== targetRoomId) {
        return room;
      }

      const nextConnections = new Set(room.connections || []);
      if (room.id === sourceRoomId) {
        nextConnections.add(targetRoomId);
      }
      if (room.id === targetRoomId) {
        nextConnections.add(sourceRoomId);
      }

      return {
        ...room,
        connections: Array.from(nextConnections),
        dungeonId
      };
    });

    this.store.dispatch(AdventureActions.updateRooms({ rooms }));
  }

  private rebuildRoomAssignments(rooms: Room[], npcs: NPC[], pgs: Pgs[]): Room[] {
    return rooms.map(room => ({
      ...room,
      npgs: npcs.filter(npc => npc.roomId === room.id),
      pgs: pgs.filter(pg => pg.roomId === room.id)
    }));
  }

  private pruneDungeons(dungeons: Dungeon[], rooms: Room[]): Dungeon[] {
    const usedIds = new Set(rooms.map(room => room.dungeonId).filter(Boolean));
    return dungeons.filter(dungeon => usedIds.has(dungeon.id));
  }
}
