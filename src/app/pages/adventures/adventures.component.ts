import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Adventure } from '../../models/dnd-object.model';
import { AuthService } from '../../services/auth.service';
import { AdventureService } from '../../services/adventure.service';
import { Router, RouterModule } from '@angular/router';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { MatDividerModule } from '@angular/material/divider';
import { CreateAdventureDialogComponent } from '../../components/dialogs/create-adventure-dialog.component';

@Component({
    selector: 'app-adventures',
    standalone: true,
    imports: [
        CommonModule,
        AsyncPipe,
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatDialogModule,
        MatDividerModule,
        RouterModule
    ],
    templateUrl: './adventures.component.html',
    styleUrl: './adventures.component.scss'
})
export class AdventuresComponent implements OnInit {
    private authService = inject(AuthService);
    private adventureService = inject(AdventureService);
    private router = inject(Router);
    private dialog = inject(MatDialog);

    adventures$: Observable<Adventure[]> = of([]);
    isLoading = true;

    ngOnInit() {
        // Check if user is logged in (double check)
        if (!this.authService.isLoggedIn()) {
            this.router.navigate(['/']);
            return;
        }

        this.adventures$ = this.authService.user$.pipe(
            switchMap(user => {
                if (user) {
                    return this.adventureService.getUserAdventures(user.uid);
                }
                return of([]);
            })
        );

        this.isLoading = false;
    }

    createNewAdventure() {
        const dialogRef = this.dialog.open(CreateAdventureDialogComponent, {
            width: '500px',
            disableClose: false
        });

        dialogRef.afterClosed().subscribe(async (result) => {
            if (result) {
                const user = this.authService.getCurrentUser();
                if (!user) return;

                try {
                    await this.adventureService.createAdventure(user.uid, result);
                } catch (error) {
                    console.error('Error creating adventure:', error);
                }
            }
        });
    }

    async deleteAdventure(adventure: Adventure) {
        const user = this.authService.getCurrentUser();
        if (!user) return;

        if (confirm(`Sei sicuro di voler eliminare "${adventure.title}"?`)) {
            await this.adventureService.deleteAdventure(user.uid, adventure.id);
        }
    }
}
