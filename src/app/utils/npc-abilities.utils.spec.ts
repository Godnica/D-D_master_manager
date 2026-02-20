import { Characteristics, Skills } from '../constants/characteristics';
import { Ability } from '../interfaces/abilities';
import { NPC } from '../interfaces/npc';
import { cloneAbilityFor, mergeAbilitiesById, normalizeNpcs, toAbilityFor } from './npc-abilities.utils';

function buildAbility(overrides: Partial<Ability> = {}): Ability {
  return {
    id: 'ab_test',
    name: 'Percezione Trappole',
    description: 'Individua una trappola nascosta',
    characteristic: Characteristics.SAGGEZZA,
    skill: Skills.PERCEZIONE,
    cd: 14,
    ripetibile: false,
    ...overrides
  };
}

describe('npc-abilities.utils', () => {
  it('normalizes legacy abilities to Ability_for with tested=false', () => {
    const legacy = buildAbility();
    const normalized = toAbilityFor(legacy);

    expect(normalized.tested).toBeFalse();
    expect(normalized.result).toBeUndefined();
  });

  it('keeps tested/result when ability is already Ability_for', () => {
    const normalized = toAbilityFor({
      ...buildAbility(),
      tested: true,
      result: 'successo'
    });

    expect(normalized.tested).toBeTrue();
    expect(normalized.result).toBe('successo');
  });

  it('merges imported abilities by id without overriding existing test state', () => {
    const existing = [{ ...cloneAbilityFor(buildAbility({ id: 'ab_one' })), tested: true, result: 'fallimento' as const }];
    const incoming = [buildAbility({ id: 'ab_one' }), buildAbility({ id: 'ab_two' })];

    const merged = mergeAbilitiesById(existing, incoming, 'merge');

    expect(merged.length).toBe(2);
    expect(merged.find(ability => ability.id === 'ab_one')?.tested).toBeTrue();
    expect(merged.find(ability => ability.id === 'ab_two')?.tested).toBeFalse();
  });

  it('replaces abilities with fresh clones when strategy=replace', () => {
    const existing = [{ ...cloneAbilityFor(buildAbility({ id: 'ab_old' })), tested: true, result: 'successoCritico' as const }];
    const incoming = [buildAbility({ id: 'ab_new' })];

    const replaced = mergeAbilitiesById(existing, incoming, 'replace');

    expect(replaced.length).toBe(1);
    expect(replaced[0].id).toBe('ab_new');
    expect(replaced[0].tested).toBeFalse();
    expect(replaced[0].result).toBeUndefined();
  });

  it('normalizes npc collections from legacy data', () => {
    const npcs: NPC[] = [
      {
        id: 'npc_1',
        name: 'Guardiano',
        description: 'Sentinella del tempio',
        roomId: 'room_1',
        abilities: [buildAbility({ id: 'ab_legacy' }) as any]
      }
    ];

    const normalized = normalizeNpcs(npcs);

    expect(normalized[0].abilities?.[0].tested).toBeFalse();
  });
});
