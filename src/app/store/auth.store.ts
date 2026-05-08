import { Injectable, signal, computed } from '@angular/core';

interface UsuarioSesion {
  usuarioId: string;
  username: string;
  esAdmin: boolean;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthStore {
  // El signal principal: privado para que nadie lo cambie de afuera sin permiso
  private _usuario = signal<UsuarioSesion | null>(null);

  // Exponemos el signal como solo lectura
  usuario = this._usuario.asReadonly();

  // Estados derivados automáticos
  estaLogueado = computed(() => !!this._usuario());
  esAdmin = computed(() => this._usuario()?.esAdmin ?? false);

  constructor() {
    // Al iniciar, intentamos recuperar la sesión del storage
    const sesionGuardada = localStorage.getItem('sesion_podcast');
    if (sesionGuardada) {
      this._usuario.set(JSON.parse(sesionGuardada));
    }
  }

  // Acciones para cambiar el estado
  setUsuario(datos: UsuarioSesion) {
    localStorage.setItem('sesion_podcast', JSON.stringify(datos));
    this._usuario.set(datos);
  }

  limpiarSesion() {
    localStorage.removeItem('sesion_podcast');
    this._usuario.set(null);
  }
}
