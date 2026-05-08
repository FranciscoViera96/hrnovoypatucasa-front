import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../store/auth.store'; // <-- 1. Importamos el Store

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit { // <-- 2. Implementamos OnInit
  loginForm: FormGroup;
  cargando: boolean = false;
  mensajeError: string | null = null;
  verClave: boolean = false;

  private authStore = inject(AuthStore); // <-- 3. Inyectamos el Store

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

  ngOnInit() {
    // 4. MAGIA: Apenas carga la pantalla de login, limpiamos la sesión fantasma
    this.authStore.limpiarSesion();
  }

  iniciarSesion() {
    if (this.loginForm.invalid) return;

    this.cargando = true;
    this.mensajeError = null;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.cargando = false;
        console.log('Ingreso autorizado.');
        this.router.navigate(['/muro']);
      },
      error: (err) => {
        this.cargando = false;

        if (err.status === 403) {
          this.mensajeError = 'Cuenta no verificada. Redirigiendo...';
          setTimeout(() => {
            this.router.navigate(['/verificacion'], {
              queryParams: { u: this.loginForm.get('username')?.value }
            });
          }, 1500);
        } else {
          this.mensajeError = err.error?.message || 'Credenciales inválidas o servidor desconectado.';
        }
      }
    });
  }
}
