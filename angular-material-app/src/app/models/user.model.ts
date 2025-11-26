/**
 * Represents a user in the application.
 * Stored in the 'users' node of the Realtime Database.
 */
export interface UserProfile {
    uid: string;
    email: string;
    displayName: string;
    photoURL?: string;
    createdAt: string;
    lastLogin: string;
}
