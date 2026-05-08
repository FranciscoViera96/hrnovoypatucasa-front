////import { Component, signal } from '@angular/core';
////import { RouterOutlet } from '@angular/router';

////@Component({
////  selector: 'app-root',
////  imports: [RouterOutlet],
////  templateUrl: './app.html',
////  styleUrl: './app.scss'
////})
////export class App {
////  protected readonly title = signal('HrnoVoyPaTuCasaWeb');
////}
//import { Component } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
//import { MuroContingenciaComponent } from './components/muro-contingencia/muro-contingencia.component';

//@Component({
//  selector: 'app-root',
//  standalone: true,
//  imports: [RouterOutlet, MuroContingenciaComponent],
//  templateUrl: './app.component.html',
//  styleUrl: './app.component.scss'
//})
//export class AppComponent {
//  title = 'hrno-podcast-web';
//}
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component'; // <-- Importamos
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent], // <-- Lo agregamos a los imports (borra el Muro de aquí si estaba)
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'hrno-podcast-web';
}
