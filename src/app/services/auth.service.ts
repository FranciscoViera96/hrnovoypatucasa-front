import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AuthStore } from '../store/auth.store'; // Ajusta la ruta según tu carpeta

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  /*private apiUrl = 'https://localhost:7130/api/Usuario';*/
  private apiUrl = 'https://api-hrnovoypatucasa-prod-arcvhndufadqhad6.brazilsouth-01.azurewebsites.net/api/Usuario';
  


  private authStore = inject(AuthStore);
  private http = inject(HttpClient);

  registrar(nuevoUsuario: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/create`, nuevoUsuario);
  }

  login(credenciales: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credenciales).pipe(
      tap(response => {
        // 1. VALIDACIÓN DE VERIFICACIÓN (Se mantiene, todos deben validar correo)
        if (!response.emailVerificado && !response.telefonoVerificado) {
          throw new Error('Debes verificar tu correo para acceder.');
        }

        // 2. ELIMINAMOS EL BLOQUEO DE ADMIN
        // Ya no lanzamos error si esAdmin es false. 
        // Simplemente guardamos la info y dejamos pasar.

        // 3. ACTUALIZAR EL STORE
        this.authStore.setUsuario({
          usuarioId: response.usuarioId,
          username: response.username,
          esAdmin: response.esAdmin, // Guardamos si es admin o no para el Front
          token: response.token
        });
      })
    );
  }

  estaAutenticado(): boolean {
    return this.authStore.estaLogueado();
  }

  logout(): void {
    this.authStore.limpiarSesion();
  }

  verificarCuenta(datos: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/verificar`, datos);
  }

  reenviarCodigo(username: string) {
    // Corregido: ya no duplicamos /Usuario porque apiUrl ya lo trae
    return this.http.post(`${this.apiUrl}/reenviar-codigo`, { username });
  }

  solicitarCodigoRecuperacion(email: string) {
    return this.http.post(`${this.apiUrl}/forgot-password`, { email });
  }

  resetearContrasena(payload: any) {
    // payload trae: { email, token, newPassword }
    return this.http.post(`${this.apiUrl}/reset-password`, payload);
  }
}
