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
    },
    {
        path: 'adventures/:id',
        loadComponent: () => import('./pages/adventure-dashboard/adventure-dashboard.component').then(m => m.AdventureDashboardComponent),
        canActivate: [authGuard],
        children: [
            {
                path: 'stanze',
                loadComponent: () => import('./pages/adventure-dashboard/sections/rooms/rooms-section.component').then(m => m.RoomsSectionComponent)
            },
            {
                path: 'items',
                loadComponent: () => import('./pages/adventure-dashboard/sections/items/items-section.component').then(m => m.ItemsSectionComponent)
            },
            {
                path: 'png',
                loadComponent: () => import('./pages/adventure-dashboard/sections/npcs/npcs-section.component').then(m => m.NpcsSectionComponent)
            },
            {
                path: 'prove',
                loadComponent: () => import('./pages/adventure-dashboard/sections/skill-checks/skill-checks.component').then(m => m.SkillChecksComponent)
            },
            {
                path: 'tesori',
                loadComponent: () => import('./pages/adventure-dashboard/sections/treasures/treasures-section.component').then(m => m.TreasuresSectionComponent)
            },
            {
                path: 'incontri',
                loadComponent: () => import('./pages/adventure-dashboard/sections/encounters/encounters-section.component').then(m => m.EncountersSectionComponent)
            }
        ]
    }
];
