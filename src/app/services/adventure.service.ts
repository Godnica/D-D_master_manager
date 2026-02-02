import { Injectable, inject } from '@angular/core';
import { Database, ref, push, set, remove, update, listVal, objectVal } from '@angular/fire/database';
import { Adventure, DndObjectType, Difficulty } from '../models/dnd-object.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class AdventureService {
    private db = inject(Database);

    /**
     * Creates a new adventure for the given user.
     * @param userId The ID of the user creating the adventure
     * @param adventureData Partial adventure data (title, description)
     * @returns Promise with the ID of the created adventure
     */
    async createAdventure(userId: string, adventureData: Partial<Adventure>): Promise<string> {
        const adventuresRef = ref(this.db, `adventures/${userId}`);
        const newAdventureRef = push(adventuresRef);
        const adventureId = newAdventureRef.key;

        if (!adventureId) throw new Error('Failed to generate adventure ID');

        const now = new Date().toISOString();

        const newAdventure: Adventure = {
            id: adventureId,
            ownerId: userId,
            type: DndObjectType.ADVENTURE,
            title: adventureData.title || 'Nuova Avventura',
            description: adventureData.description || '',
            name: adventureData.title || 'Nuova Avventura', // Inherited from DndObject
            properties: {},
            numberOfPlayers: adventureData.numberOfPlayers || 4,
            pg: [],
            difficulty: adventureData.difficulty || Difficulty.MEDIUM, // Default to MEDIUM
            createdAt: now,
            updatedAt: now
        };

        await set(newAdventureRef, newAdventure);
        return adventureId;
    }

    /**
     * Returns an Observable list of adventures for a specific user.
     * @param userId The user ID
     */
    getUserAdventures(userId: string): Observable<Adventure[]> {
        const adventuresRef = ref(this.db, `adventures/${userId}`);
        return listVal<Adventure>(adventuresRef).pipe(
            map(adventures => adventures || []) // Ensure we return empty array if null
        );
    }

    /**
     * Deletes an adventure by ID.
     * @param userId The user ID
     * @param adventureId The adventure ID
     */
    async deleteAdventure(userId: string, adventureId: string): Promise<void> {
        const adventureRef = ref(this.db, `adventures/${userId}/${adventureId}`);
        await remove(adventureRef);
    }

    /**
     * Returns an Observable of a single adventure.
     * @param userId The user ID
     * @param adventureId The adventure ID
     */
    getAdventure(userId: string, adventureId: string): Observable<Adventure | null> {
        const adventureRef = ref(this.db, `adventures/${userId}/${adventureId}`);
        return objectVal<Adventure>(adventureRef);
    }

    /**
     * Updates the environment variables of an adventure in Firebase.
     */
    async updateAdventureEnvironment(userId: string, adventureId: string, data: Partial<Adventure>): Promise<void> {
        const adventureRef = ref(this.db, `adventures/${userId}/${adventureId}`);
        await update(adventureRef, data);
    }
}
