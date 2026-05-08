import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component';
import { MuroContingenciaComponent } from './components/muro-contingencia/muro-contingencia.component';
import { EpisodiosComponent } from './components/episodios/episodios.component';
import { SupervivenciaComponent } from './components/supervivencia/supervivencia.component';
import { VerificacionComponent } from './components/verificacion/verificacion.component';
import { RecuperarComponent } from './components/recuperar/recuperar.component'; // <-- 1. IMPORTA ESTO
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Rutas públicas
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'verificacion', component: VerificacionComponent },
  { path: 'recuperar', component: RecuperarComponent }, // <-- 2. AGREGA LA RUTA AQUÍ

  // Rutas Privadas
  { path: 'muro', component: MuroContingenciaComponent, canActivate: [authGuard] },
  { path: 'episodios', component: EpisodiosComponent, canActivate: [authGuard] },
  { path: 'supervivencia', component: SupervivenciaComponent, canActivate: [authGuard] },

  { path: '**', redirectTo: 'login' }
];
