import { Injectable, inject } from '@angular/core';
import { Database, ref, set, update, get, child } from '@angular/fire/database';
import { User } from '@angular/fire/auth';
import { UserProfile } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})
export class UserDbService {
    private db = inject(Database);

    /**
     * Saves or updates the user profile in the Realtime Database.
     * Called after a successful login.
     * 
     * @param user The Firebase Auth user object
     */
    async saveUserToDatabase(user: User): Promise<void> {
        const userRef = ref(this.db, `users/${user.uid}`);

        // Check if user already exists to preserve 'createdAt'
        const snapshot = await get(userRef);
        const now = new Date().toISOString();

        if (snapshot.exists()) {
            // Update only lastLogin and basic info if changed
            await update(userRef, {
                email: user.email,
                displayName: user.displayName || 'Anonymous',
                photoURL: user.photoURL,
                lastLogin: now
            });
        } else {
            // Create new user profile
            const newUser: UserProfile = {
                uid: user.uid,
                email: user.email || '',
                displayName: user.displayName || 'Anonymous',
                photoURL: user.photoURL || '',
                createdAt: now,
                lastLogin: now
            };
            await set(userRef, newUser);
        }
    }

    /**
     * Retrieves the user profile from the database.
     * @param uid The user's unique ID
     */
    async getUserProfile(uid: string): Promise<UserProfile | null> {
        const dbRef = ref(this.db);
        const snapshot = await get(child(dbRef, `users/${uid}`));
        if (snapshot.exists()) {
            return snapshot.val() as UserProfile;
        } else {
            return null;
        }
    }
}
