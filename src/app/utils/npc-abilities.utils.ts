import { Ability, Ability_for, AbilityOutcome } from '../interfaces/abilities';
import { NPC } from '../interfaces/npc';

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
