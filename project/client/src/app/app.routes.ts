import { Routes } from '@angular/router';
import { AuthGuard } from './guard/auth.guard';
import { RedirectIfAuthenticatedGuard } from './guard/redirect-if-authenticated.guard';

export const routes: Routes = [
  {
    path: 'signin',
    loadComponent: () =>
      import('./signin/signin.component').then(m => m.SignInComponent),
    canActivate: [RedirectIfAuthenticatedGuard]
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./signup/signup.component').then(m => m.SignupComponent),
    canActivate: [RedirectIfAuthenticatedGuard]
  },
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('./profile/profile.routes').then(m => m.PROFILE_ROUTES),
    canActivate: [AuthGuard]
  }
];
