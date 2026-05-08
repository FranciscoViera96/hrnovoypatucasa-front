//import { Routes } from '@angular/router';
//import { MuroContingenciaComponent } from './components/muro-contingencia/muro-contingencia.component';
//import { EpisodiosComponent } from './components/episodios/episodios.component';
//import { SupervivenciaComponent } from './components/supervivencia/supervivencia.component'; // <-- Importamos
//import { LoginComponent } from './components/login/login.component';
//import { RegistroComponent } from './components/registro/registro.component';

//export const routes: Routes = [
//  { path: '', component: MuroContingenciaComponent },
//  { path: 'episodios', component: EpisodiosComponent },
//  { path: 'supervivencia', component: SupervivenciaComponent }, // <-- Agregamos la ruta
//  { path: 'login', component: LoginComponent },
//  { path: 'registro', component: RegistroComponent },
//  { path: '**', redirectTo: '' }
//];
import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component';
import { MuroContingenciaComponent } from './components/muro-contingencia/muro-contingencia.component';
import { EpisodiosComponent } from './components/episodios/episodios.component';
import { SupervivenciaComponent } from './components/supervivencia/supervivencia.component';
import { VerificacionComponent } from './components/verificacion/verificacion.component'; // Lo crearemos en el paso 3
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  // Si entran a la raíz de la página, los mandamos al login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Rutas públicas (No necesitan token)
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'verificacion', component: VerificacionComponent },

  // Rutas Privadas (Blindadas con el Guardián)
  { path: 'muro', component: MuroContingenciaComponent, canActivate: [authGuard] },
  { path: 'episodios', component: EpisodiosComponent, canActivate: [authGuard] },
  { path: 'supervivencia', component: SupervivenciaComponent, canActivate: [authGuard] },

  // Ruta comodín: Si escriben cualquier cosa rara en la URL, van al login
  { path: '**', redirectTo: 'login' }
];
