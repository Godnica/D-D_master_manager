import { Injectable, inject } from '@angular/core';
import { Auth, GoogleAuthProvider, signInWithPopup, signOut, user, User } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { UserDbService } from './user-db.service';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private auth: Auth = inject(Auth);
    private userDbService = inject(UserDbService);
    user$: Observable<User | null>;
    currentUser: User | null = null;

    constructor() {
        this.user$ = user(this.auth);
        this.user$.subscribe(user => {
            this.currentUser = user;
        });
    }

    async loginWithGoogle(): Promise<void> {
        try {
            const provider = new GoogleAuthProvider();
            provider.setCustomParameters({
                prompt: 'select_account'
            });
            const result = await signInWithPopup(this.auth, provider);

            // Save user to Realtime Database
            if (result.user) {
                await this.userDbService.saveUserToDatabase(result.user);
            }

            console.log('Login successful:', result.user);
        } catch (error) {
            console.error('Error during login:', error);
            throw error;
        }
    }

    async logout(): Promise<void> {
        try {
            await signOut(this.auth);
            console.log('Logout successful');
        } catch (error) {
            console.error('Error during logout:', error);
            throw error;
        }
    }

    isLoggedIn(): boolean {
        return this.currentUser !== null;
    }

    getCurrentUser(): User | null {
        return this.currentUser;
    }

    getUserDisplayName(): string {
        return this.currentUser?.displayName || 'Utente';
    }

    getUserPhotoURL(): string | null {
        return this.currentUser?.photoURL || null;
    }

    getUserEmail(): string {
        return this.currentUser?.email || '';
    }
}
