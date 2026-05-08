import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-verificacion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container d-flex justify-content-center align-items-center" style="min-height: calc(100vh - 76px);">
    <div class="card shadow-lg border-0 rounded-4" style="max-width: 400px; width: 100%; background-color: #212529;">
      <div class="card-body p-5 text-center">
        <i class="bi bi-shield-check text-danger" style="font-size: 3rem;"></i>
        <h3 class="fw-bold text-white mt-3 mb-2">Verificación Requerida</h3>
        <p class="text-white-50 small mb-4">Ingresa el código enviado a tu correo o teléfono para activar tu cuenta.</p>

        @if (mensajeError) {
          <div class="alert alert-danger py-2 px-3 mb-3 rounded-3 shadow-sm"><small class="fw-bold">{{ mensajeError }}</small></div>
        }
        
        @if (mensajeExito) {
          <div class="alert alert-success py-2 px-3 mb-3 rounded-3 shadow-sm"><small class="fw-bold">{{ mensajeExito }}</small></div>
        }

        <!-- Bloqueamos solo si cuentaVerificada es true -->
        <input type="text" class="form-control bg-dark text-white border-secondary mb-3 text-center fs-5 tracking-widest" 
               placeholder="123456" [(ngModel)]="codigo" maxlength="6" [disabled]="cuentaVerificada">

        <!-- Bloqueamos solo si cuentaVerificada es true -->
        <button class="btn btn-danger w-100 fw-bold py-2 rounded-3 shadow-sm mb-3" (click)="verificar()" [disabled]="cuentaVerificada">
          Activar Cuenta
        </button>
        
        <!-- SECCIÓN DE REENVÍO NUEVA -->
        <div class="mt-4 mb-3 pt-3 border-top border-secondary text-center">
          <span class="text-white-50 small d-block mb-2">¿No recibiste el correo? Revisa tu Spam o</span>
          
          <button class="btn btn-outline-secondary btn-sm rounded-3 shadow-none" 
                  (click)="pedirNuevoCodigo()" 
                  [disabled]="tiempoEspera > 0 || reenviando || cuentaVerificada">
            
            @if (reenviando) {
              <span class="spinner-border spinner-border-sm me-1"></span> Transmitiendo...
            } @else if (tiempoEspera > 0) {
              <i class="bi bi-clock-history me-1"></i> Reenviar en {{ tiempoEspera }}s
            } @else {
              <i class="bi bi-envelope-arrow-up me-1"></i> Solicitar Nuevo Código
            }
          </button>
        </div>

        <button class="btn btn-link text-secondary text-decoration-none small mt-2" (click)="volverLogin()">
          Volver al Login
        </button>
      </div>
    </div>
  </div>
  `
})
export class VerificacionComponent implements OnInit {
  codigo: string = '';
  mensajeError: string | null = null;
  mensajeExito: string | null = null;
  usernameRecibido: string = '';

  // NUEVA VARIABLE: Solo bloquea los inputs si la cuenta ya está verificada
  cuentaVerificada: boolean = false;

  reenviando: boolean = false;
  tiempoEspera: number = 0;
  intervalo: any;

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe((params: any) => {
      this.usernameRecibido = params['u'] || '';
    });
  }

  verificar() {
    if (this.codigo.length < 6) {
      this.mensajeError = 'El código debe tener 6 dígitos.';
      return;
    }

    this.mensajeError = null;

    this.authService.verificarCuenta({
      username: this.usernameRecibido,
      token: this.codigo
    }).subscribe({
      next: (res: any) => {
        this.cuentaVerificada = true; // Bloquea todo
        this.mensajeExito = '¡CUENTA VERIFICADA CON ÉXITO!';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err: any) => {
        this.mensajeError = err.error?.message || 'Código inválido o expirado.';
      }
    });
  }

  pedirNuevoCodigo() {
    if (this.tiempoEspera > 0 || !this.usernameRecibido) return;

    this.reenviando = true;
    this.mensajeError = null;
    this.mensajeExito = null;

    this.authService.reenviarCodigo(this.usernameRecibido).subscribe({
      next: () => {
        this.reenviando = false;
        this.mensajeExito = '¡Nuevo código enviado a tu correo!';
        this.iniciarTemporizador();

        // Limpiamos el mensaje de éxito a los 5 segundos para que no estorbe visualmente
        setTimeout(() => {
          if (!this.cuentaVerificada) {
            this.mensajeExito = null;
          }
        }, 3000);
      },
      error: (err: any) => {
        this.reenviando = false;
        this.mensajeError = err.error?.message || 'Error al intentar reenviar el código.';
      }
    });
  }

  iniciarTemporizador() {
    this.tiempoEspera = 60;

    if (this.intervalo) {
      clearInterval(this.intervalo);
    }

    this.intervalo = setInterval(() => {
      this.tiempoEspera--;
      if (this.tiempoEspera <= 0) {
        clearInterval(this.intervalo);
      }
    }, 1000);
  }

  volverLogin() {
    this.router.navigate(['/login']);
  }
}
