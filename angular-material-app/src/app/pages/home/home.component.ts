import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [
        MatButtonModule,
        MatIconModule,
        MatCardModule
    ],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {
    private authService = inject(AuthService);
    private router = inject(Router);

    async startAdventure() {
        console.log('Start Adventure clicked');
        const user = this.authService.getCurrentUser();
        console.log('Current user:', user);

        if (user) {
            console.log('User logged in, navigating to adventures...');
            await this.router.navigate(['/adventures']);
        } else {
            console.log('User not logged in, starting login flow...');
            try {
                await this.authService.loginWithGoogle();
                // Check again after login attempt
                const newUser = this.authService.getCurrentUser();
                if (newUser) {
                    console.log('Login successful, navigating to adventures...');
                    await this.router.navigate(['/adventures']);
                }
            } catch (error) {
                console.error('Login cancelled or failed', error);
            }
        }
    }
}
