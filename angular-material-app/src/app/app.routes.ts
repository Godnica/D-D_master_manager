import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AdventuresComponent } from './pages/adventures/adventures.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'adventures',
        component: AdventuresComponent,
        canActivate: [authGuard]
    }
];
