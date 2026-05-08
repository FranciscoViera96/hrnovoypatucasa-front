import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  cargando: boolean = false;
  mensajeError: string | null = null;
  verClave: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  iniciarSesion() {
    if (this.loginForm.invalid) return;

    this.cargando = true;
    this.mensajeError = null;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.cargando = false;
        console.log('Ingreso autorizado.');
        // Si entra bien, lo mandamos al Muro (o al Panel cuando lo tengas)
        this.router.navigate(['/muro']);
      },
      error: (err) => {
        this.cargando = false;

        // AQUÍ ESTÁ LA MAGIA: Evaluamos qué tipo de error mandó el backend
        if (err.status === 403) {
           this.mensajeError = 'Cuenta no verificada. Redirigiendo...';
           setTimeout(() => {
             // Le pasamos el username por la URL sin que se dé cuenta
             this.router.navigate(['/verificacion'], { 
               queryParams: { u: this.loginForm.get('username')?.value } 
             });
           }, 1500);
        } else {
          // Cualquier otro error (ej. 400 Bad Request por clave mala)
          this.mensajeError = err.error?.message || 'Credenciales inválidas o servidor desconectado.';
        }
      }
    });
  }
}
