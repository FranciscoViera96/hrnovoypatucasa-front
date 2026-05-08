import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EpisodioService } from '../../services/episodio.service';

@Component({
  selector: 'app-episodios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './episodios.component.html',
  styleUrls: ['./episodios.component.scss']
})
export class EpisodiosComponent implements OnInit {
  episodios: any[] = [];
  cargando: boolean = true;

  reproduciendoAudioId: number | null = null;
  videoSeleccionado: any = null; // <--- Nueva variable para el PopUp

  constructor(private episodioService: EpisodioService) { }

  ngOnInit(): void {
    this.cargarEpisodios();
  }

  cargarEpisodios() {
    this.episodioService.getCatalogo().subscribe({
      next: (data: any[]) => {
        this.episodios = data;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error('Interferencia en la señal del podcast:', err);
        this.cargando = false;
      }
    });
  }

  activarAudio(id: number) {
    this.reproduciendoAudioId = id;
  }

  // Ahora el video abre el Modal
  abrirVideo(ep: any) {
    this.videoSeleccionado = ep;
    this.reproduciendoAudioId = null; // Apagamos el audio si estaba sonando algo
  }

  cerrarVideo() {
    this.videoSeleccionado = null; // Esto destruye el PopUp y corta el video
  }
}
