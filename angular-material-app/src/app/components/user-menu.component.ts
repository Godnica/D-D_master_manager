import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user-menu',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule
  ],
  template: `
    <div class="user-menu">
      @if (authService.isLoggedIn()) {
        <button mat-icon-button [matMenuTriggerFor]="userMenu">
          @if (authService.getUserPhotoURL()) {
            <img [src]="authService.getUserPhotoURL()" alt="User" class="user-avatar">
          } @else {
            <mat-icon>account_circle</mat-icon>
          }
        </button>
        <mat-menu #userMenu="matMenu">
          <div class="user-info" mat-menu-item disabled>
            <div class="user-details">
              @if (authService.getUserPhotoURL()) {
                <img [src]="authService.getUserPhotoURL()" alt="User" class="menu-avatar">
              }
              <div class="user-text">
                <div class="user-name">{{ authService.getUserDisplayName() }}</div>
                <div class="user-email">{{ authService.getUserEmail() }}</div>
              </div>
            </div>
          </div>
          <mat-divider></mat-divider>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon>
            <span>Esci</span>
          </button>
        </mat-menu>
      } @else {
        <button mat-icon-button (click)="login()">
          <mat-icon>account_circle</mat-icon>
        </button>
      }
    </div>
  `,
  styles: [`
    .user-menu {
      display: flex;
      align-items: center;
    }

    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
    }

    .user-info {
      pointer-events: none;
      opacity: 1 !important;
    }

    .user-details {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 0;
    }

    .menu-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      object-fit: cover;
    }

    .user-text {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-weight: 500;
      font-size: 14px;
      color: #333;
    }

    .user-email {
      font-size: 12px;
      color: #666;
    }

    ::ng-deep .mat-mdc-menu-content {
      padding: 8px 0 !important;
    }
  `]
})
export class UserMenuComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  async login() {
    try {
      await this.authService.loginWithGoogle();
    } catch (error) {
      console.error('Login failed:', error);
    }
  }

  async logout() {
    try {
      await this.authService.logout();
      // Navigate to home page after logout
      await this.router.navigate(['/']);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  }
}
