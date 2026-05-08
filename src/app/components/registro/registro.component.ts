import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // RouterLink para el botón de "Volver al login"
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss']
})
export class RegistroComponent {
  registroForm: FormGroup;
  cargando: boolean = false;
  mensajeError: string | null = null;
  mensajeExito: string | null = null;
  verClave: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registroForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      /*telefono: ['', [Validators.required]],*/
      telefono: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(8),
        Validators.pattern('^[0-9]+$') 
      ]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.coincidenPasswords }); // Aplicamos la validación cruzada
  }

  // Validador personalizado para chequear que las claves sean iguales
  coincidenPasswords(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      control.get('confirmPassword')?.setErrors({ noCoincide: true });
      return { noCoincide: true };
    }
    return null;
  }

  registrarUsuario() {
    if (this.registroForm.invalid) return;

    this.cargando = true;
    this.mensajeError = null;
    this.mensajeExito = null;

    // Extraemos los valores del formulario
    const formValues = this.registroForm.value;

    // MAGIA: Armamos el número completo para la BD (ej: "569" + "12345678")
    const telefonoCompleto = '569' + formValues.telefono;

    // Preparamos el objeto exacto que pide la API, ignorando el confirmPassword
    const datosRegistro = {
      username: formValues.username,
      email: formValues.email,
      telefono: telefonoCompleto, // Mandamos el número fusionado
      password: formValues.password
    };

    this.authService.registrar(datosRegistro).subscribe({
      next: (res) => {
        this.cargando = false;
        this.mensajeExito = '¡Registro exitoso! Iniciando protocolo de verificación...';

        setTimeout(() => {
          this.router.navigate(['/verificacion'], {
            queryParams: { u: datosRegistro.username }
          });
        }, 3000);
      },
      error: (err) => {
        this.cargando = false;
        this.mensajeError = err.error?.message || err.message || 'Error al procesar el registro.';
      }
    });
  }
}
