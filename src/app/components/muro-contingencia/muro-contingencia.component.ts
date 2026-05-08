import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoticiaService } from '../../services/noticia.service';

@Component({
  selector: 'app-muro-contingencia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './muro-contingencia.component.html',
  styleUrls: ['./muro-contingencia.component.scss']
})
export class MuroContingenciaComponent implements OnInit {

  noticias: any[] = [];
  cargando: boolean = true;

  noticiaSeleccionada: any = null;

  constructor(private noticiaService: NoticiaService) { }

  ngOnInit(): void {
    this.cargarMuro();
  }

  cargarMuro() {
    this.noticiaService.getFeedResistencia().subscribe({
      next: (data: any[]) => {
        this.noticias = data;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error('Interferencia de señal:', err);
        this.cargando = false;
      }
    });
  }

  verDetalle(noticia: any) {
    this.noticiaSeleccionada = noticia;
  }

  cerrarModal() {
    this.noticiaSeleccionada = null;
  }
}
