//import { Injectable } from '@angular/core';

//@Injectable({
//  providedIn: 'root',
//})
//export class Noticia {}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/*const API_URL = 'https://localhost:7130/api/Noticia'; */
const API_URL = 'https://api-hrnovoypatucasa-prod-arcvhndufadqhad6.brazilsouth-01.azurewebsites.net/api/Noticia'; 

@Injectable({
  providedIn: 'root'
})
export class NoticiaService {
  constructor(private http: HttpClient) { }

  getFeedResistencia(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/feed`);
  }
}
