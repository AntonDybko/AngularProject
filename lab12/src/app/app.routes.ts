import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { authGuard } from './guard/auth.guard';

export const routes: Routes = [
    {
      path: 'home',
      loadComponent: () =>
        import('./home/home.component').then((m) => m.HomeComponent),
    },
    {
        path: 'login',
        loadComponent: () =>
          import('./login/login.component').then((m) => m.LoginComponent),
    },
    {
      path: 'profile',
      loadComponent: () =>
        import('./profile/profile.component').then((m) => m.ProfileComponent),
      canActivate: [authGuard]
    },
    { 
      path: '**', 
      component: PageNotFoundComponent,
    }
  ];
  
