import { Component, inject } from '@angular/core';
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

  cerrarSesion() {
    // 1. Matamos el fondo oscuro (backdrop) de Bootstrap a la fuerza
    const backdrop = document.querySelector('.offcanvas-backdrop');
    if (backdrop) {
      backdrop.remove();
    }

    // 2. Restauramos el scroll del cuerpo de la página por si se quedó bloqueado
    document.body.style.overflow = 'auto';
    document.body.style.paddingRight = '0';

    // 3. Ahora sí, nos deslogueamos con seguridad
    this.authService.logout();
    this.authStore.limpiarSesion();
    this.router.navigate(['/login']);
  }
}
