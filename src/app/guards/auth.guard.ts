import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../stores/auth.store';

// Wie niet is ingelogd, gaat naar het inlogscherm
export const authGuard: CanActivateFn = () =>
  inject(AuthStore).loggedIn() || inject(Router).createUrlTree(['/login']);
