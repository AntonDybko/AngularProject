import { Routes } from '@angular/router';
import { authGuard } from './guard/auth.guard';
import { redirectIfAuthenticatedGuard } from './guard/redirect-if-authenticated.guard';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';

export const routes: Routes = [
  {
    path: 'signin',
    loadComponent: () =>
      import('./signin/signin.component').then((m) => m.SignInComponent),
    canActivate: [redirectIfAuthenticatedGuard]
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./signup/signup.component').then((m) => m.SignupComponent),
    canActivate: [redirectIfAuthenticatedGuard]
  },
  {
    path: '',
    loadComponent: () =>
      import('./games/game-list/game-list.component').then((m) => m.GameListComponent),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadChildren: () =>
      import('./profile/profile.routes').then((m) => m.PROFILE_ROUTES),
    canActivate: [authGuard]
  },
  {
    path: 'games',
    loadChildren: () =>
      import('./games/games.routes').then((m) => m.GAMES_ROUTES),
    canActivate: [authGuard]
  },
  { 
    path: '**', 
    component: PageNotFoundComponent,
    canActivate: [authGuard]
  }
];
