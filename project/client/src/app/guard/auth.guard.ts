import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../service/auth.service';

export const AuthGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if the user is logged in
  if (authService.isSignedIn()) {
    return true; // Allow access to the route
  }

  // If not logged in, redirect to the login page
  return router.createUrlTree(['/signin']);
};