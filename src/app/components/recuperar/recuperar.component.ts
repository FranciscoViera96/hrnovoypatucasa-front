import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-recuperar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './recuperar.component.html'
})
export class RecuperarComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  recuperarForm: FormGroup;

  // Control de la vista
  paso: number = 1; // 1: Pedir Correo | 2: Ingresar Código y Nueva Clave
  cargando: boolean = false;
  mensaje: string | null = null;
  esError: boolean = false;
  verClave: boolean = false;

  constructor() {
    this.recuperarForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      codigo: [''],
      nuevaClave: ['']
    });
  }

  // PASO 1: Enviar el correo para recibir el código
  solicitarCodigo() {
    // Validar solo el email
    if (this.recuperarForm.get('email')?.invalid) return;

    this.cargando = true;
    this.mensaje = null;

    this.authService.solicitarCodigoRecuperacion(this.recuperarForm.value.email).subscribe({
      next: () => {
        this.cargando = false;
        this.esError = false;
        this.mensaje = 'Hemos enviado un código de 6 dígitos a tu correo.';
        this.paso = 2; // Avanzamos al paso 2

        // Hacemos que código y clave sean obligatorios ahora
        this.recuperarForm.get('codigo')?.setValidators([Validators.required, Validators.minLength(6)]);
        this.recuperarForm.get('nuevaClave')?.setValidators([Validators.required, Validators.minLength(6)]);
        this.recuperarForm.get('codigo')?.updateValueAndValidity();
        this.recuperarForm.get('nuevaClave')?.updateValueAndValidity();
      },
      error: (err) => {
        this.cargando = false;
        this.esError = true;
        this.mensaje = err.error?.message || 'No pudimos procesar la solicitud. Verifica tu correo.';
      }
    });
  }

  // PASO 2: Enviar el código y la nueva contraseña
  cambiarContrasena() {
    if (this.recuperarForm.invalid) return;

    this.cargando = true;
    this.mensaje = null;

    const payload = {
      email: this.recuperarForm.value.email,
      token: this.recuperarForm.value.codigo,
      newPassword: this.recuperarForm.value.nuevaClave
    };

    this.authService.resetearContrasena(payload).subscribe({
      next: () => {
        this.cargando = false;
        this.esError = false;
        this.mensaje = '¡Contraseña actualizada con éxito! Redirigiendo...';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.cargando = false;
        this.esError = true;
        this.mensaje = err.error?.message || 'Código inválido o expirado.';
      }
    });
  }
}
