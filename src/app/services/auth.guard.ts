import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estaAutenticado()) {
    return true; // Pasa, tiene la credencial
  } else {
    router.navigate(['/login']); // Pa' fuera, mandado al login
    return false;
  }
};
