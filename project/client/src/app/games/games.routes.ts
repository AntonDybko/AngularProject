import { Routes } from '@angular/router';

export const GAMES_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./game-list/game-list.component').then((m) => m.GameListComponent)
  },
  {
    path: 'create',
    loadComponent: () =>
      import('./game-form/game-form.component').then((m) => m.GameFormComponent),
  },
  {
    path: ':id/update',
    loadComponent: () =>
      import('./game-form/game-form.component').then((m) => m.GameFormComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./game-details/game-details.component').then((m) => m.GameDetailsComponent),
  },
];