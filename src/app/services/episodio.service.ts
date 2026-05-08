import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/*const API_URL = 'https://localhost:7130/api/Episodio';*/
const API_URL = 'https://api-hrnovoypatucasa-prod-arcvhndufadqhad6.brazilsouth-01.azurewebsites.net/api/Episodio';

@Injectable({
  providedIn: 'root'
})
export class EpisodioService {
  constructor(private http: HttpClient) { }

  getCatalogo(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/catalogo`);
  }
}
