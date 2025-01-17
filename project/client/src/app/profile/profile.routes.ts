import { Routes } from '@angular/router';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./profile-details/profile-details.component').then((m) => m.ProfileDetailsComponent)
  },
  {
    path: 'password/change',
    loadComponent: () =>
      import('./password-change/password-change.component').then((m) => m.PasswordChangeComponent),
  },
];
