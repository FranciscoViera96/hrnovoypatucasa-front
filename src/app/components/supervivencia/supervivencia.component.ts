import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupervivenciaService } from '../../services/supervivencia.service';

@Component({
  selector: 'app-supervivencia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './supervivencia.component.html',
  styleUrls: ['./supervivencia.component.scss']
})
export class SupervivenciaComponent implements OnInit {
  tips: any[] = [];
  cargando: boolean = true;

  // Variable para el Modal
  tipSeleccionado: any = null;

  constructor(private supervivenciaService: SupervivenciaService) { }

  ngOnInit(): void {
    this.cargarTips();
  }

  cargarTips() {
    this.supervivenciaService.getTipsCatalogo().subscribe({
      next: (data: any[]) => {
        this.tips = data;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error('Error al cargar los tips de supervivencia:', err);
        this.cargando = false;
      }
    });
  }

  // Funciones del PopUp
  verDetalle(tip: any) {
    this.tipSeleccionado = tip;
  }

  cerrarModal() {
    this.tipSeleccionado = null;
  }
}
