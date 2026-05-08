import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AuthStore } from '../../store/auth.store'; // Importa tu Store
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  // Inyectamos el Store y el Router
  public authStore = inject(AuthStore);
  private router = inject(Router);
  private authService = inject(AuthService);

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
