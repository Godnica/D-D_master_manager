import { Injectable, inject } from '@angular/core';
import { Database, ref, set } from '@angular/fire/database';
import { Ability } from '../interfaces/abilities';

@Injectable({
    providedIn: 'root'
})
export class AbilityDbService {
    private db = inject(Database);

    async saveAbilities(userId: string, adventureId: string, abilities: Ability[]): Promise<void> {
        const abilitiesRef = ref(this.db, `adventures/${userId}/${adventureId}/abilities`);
        await set(abilitiesRef, this.stripUndefinedDeep(abilities));
    }

    private stripUndefinedDeep<T>(value: T): T {
        if (Array.isArray(value)) {
            return value
                .map(item => this.stripUndefinedDeep(item))
                .filter(item => item !== undefined) as T;
        }

        if (value !== null && typeof value === 'object') {
            const cleanedEntries = Object.entries(value as Record<string, unknown>)
                .filter(([, entryValue]) => entryValue !== undefined)
                .map(([key, entryValue]) => [key, this.stripUndefinedDeep(entryValue)]);

            return Object.fromEntries(cleanedEntries) as T;
        }

        return value;
    }
}
