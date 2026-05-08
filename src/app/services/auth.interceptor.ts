import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthStore } from '../store/auth.store'; // <-- Ojo con la ruta, ajusta si tu store está en otra carpeta

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Inyectamos el Store
  const authStore = inject(AuthStore);

  // Le sacamos el token directamente al Signal del usuario
  const token = authStore.usuario()?.token;

  // Si hay token, clonamos la petición y le agregamos la cabecera de Autorización
  if (token) {
    const peticionClonada = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(peticionClonada);
  }

  // Si no hay token (ej: usuario no logueado), la petición pasa tal cual
  return next(req);
};
