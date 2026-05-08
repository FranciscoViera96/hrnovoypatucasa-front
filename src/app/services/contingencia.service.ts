import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContingenciaService {
  // Ajusta esto al nombre real de tu controlador en C# (ej: /api/Noticia o /api/Contingencia)
  /*private apiUrl = 'https://localhost:7130/api/Noticia';*/
  private apiUrl = 'https://api-hrnovoypatucasa-prod-arcvhndufadqhad6.brazilsouth-01.azurewebsites.net/api/Noticia';
  
  constructor(private http: HttpClient) { }

  obtenerNoticias(): Observable<any[]> {
    // Gracias al Interceptor, este simple GET ya viaja con tu Token JWT
    return this.http.get<any[]>(this.apiUrl);
  }
}
