import { Routes } from '@angular/router';

export const GAMES_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent)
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
];