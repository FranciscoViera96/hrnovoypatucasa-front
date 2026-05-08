import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SupervivenciaService {
  // Apuntando al backend que ya tienes listo
  /*private apiUrl = 'https://localhost:7130/api/TipEconomia';*/
  private apiUrl = 'https://api-hrnovoypatucasa-prod-arcvhndufadqhad6.brazilsouth-01.azurewebsites.net/api/TipEconomia';

  constructor(private http: HttpClient) { }

  getTipsCatalogo(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/list`);
  }
}
