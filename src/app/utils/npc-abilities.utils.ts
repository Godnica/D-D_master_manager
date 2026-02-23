import { Ability, Ability_for, AbilityOutcome } from '../interfaces/abilities';
import { AdventureItem } from '../interfaces/item';
import { NPC } from '../interfaces/npc';
import { Room } from '../interfaces/rooms';

const VALID_OUTCOMES: AbilityOutcome[] = ['successo', 'successoCritico', 'fallimento', 'fallimentoCritico'];

export function isAbilityOutcome(value: unknown): value is AbilityOutcome {
  return typeof value === 'string' && VALID_OUTCOMES.includes(value as AbilityOutcome);
}

export function toAbilityFor(ability: Ability | Ability_for): Ability_for {
  const candidate = ability as Partial<Ability_for>;
  const normalized: Ability_for = {
    ...ability,
    tested: !!candidate.tested
  };

  if (isAbilityOutcome(candidate.result)) {
    normalized.result = candidate.result;
  } else {
    delete normalized.result;
  }

  return normalized;
}

export function cloneAbilityFor(ability: Ability): Ability_for {
  return {
    ...ability,
    tested: false
  };
}

export function mergeAbilitiesById(
  currentAbilities: Ability_for[],
  incomingAbilities: Ability[],
  strategy: 'merge' | 'replace'
): Ability_for[] {
  const clonedIncoming = incomingAbilities.map(cloneAbilityFor);
  if (strategy === 'replace') {
    return clonedIncoming;
  }

  const byId = new Map<string, Ability_for>();
  for (const ability of currentAbilities) {
    byId.set(ability.id, ability);
  }
  for (const ability of clonedIncoming) {
    if (!byId.has(ability.id)) {
      byId.set(ability.id, ability);
    }
  }
  return Array.from(byId.values());
}

export function normalizeNpc(npc: NPC): NPC {
  return {
    ...npc,
    abilities: (npc.abilities || []).map(toAbilityFor)
  };
}

export function normalizeNpcs(npcs: NPC[]): NPC[] {
  return (npcs || []).map(normalizeNpc);
}

export function normalizeItem(item: AdventureItem): AdventureItem {
  return {
    ...item,
    abilities: (item.abilities || []).map(toAbilityFor)
  };
}

export function normalizeItems(items: AdventureItem[]): AdventureItem[] {
  return (items || []).map(normalizeItem);
}

export function cloneItemForRoom(item: AdventureItem): AdventureItem {
  return {
    ...item,
    abilities: (item.abilities || []).map(ability => cloneAbilityFor(ability))
  };
}

export function mergeItemsById(
  currentItems: AdventureItem[],
  incomingItems: AdventureItem[],
  strategy: 'merge' | 'replace'
): AdventureItem[] {
  const clonedIncoming = incomingItems.map(cloneItemForRoom);
  if (strategy === 'replace') {
    return clonedIncoming;
  }

  const byId = new Map<string, AdventureItem>();
  for (const item of currentItems) {
    byId.set(item.id, item);
  }
  for (const item of clonedIncoming) {
    if (!byId.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values());
}

export function normalizeRoom(room: Room): Room {
  return {
    ...room,
    abilities: (room.abilities || []).map(toAbilityFor),
    npgs: room.npgs || [],
    pgs: room.pgs || [],
    items: normalizeItems(room.items || []),
    connections: room.connections || [],
    dungeonId: room.dungeonId || ''
  };
}

export function normalizeRooms(rooms: Room[]): Room[] {
  return (rooms || []).map(normalizeRoom);
}
