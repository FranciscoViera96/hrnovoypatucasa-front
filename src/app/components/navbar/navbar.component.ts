import { Component, inject, HostListener, ElementRef } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthStore } from '../../store/auth.store';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  public authStore = inject(AuthStore);
  private router = inject(Router);
  private authService = inject(AuthService);
  private eRef = inject(ElementRef); // Necesario para detectar clics

  menuPerfilAbierto: boolean = false;

  togglePerfil() {
    this.menuPerfilAbierto = !this.menuPerfilAbierto;
  }

  cerrarSesion() {
    this.authService.logout();
    this.menuPerfilAbierto = false;
    this.router.navigate(['/login']);
  }

  // MAGIA: Escucha cada clic en el documento
  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    // Si el clic NO fue dentro del componente Navbar...
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.menuPerfilAbierto = false; // Cierra el PopUp del perfil

      // Opcional: También cerramos el menú hamburguesa móvil de Bootstrap si estaba abierto
      const navbarCollapse = document.getElementById('navbarNav');
      if (navbarCollapse?.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
      }
    }
  }
}
