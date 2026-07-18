import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Producto } from './prod-list/producto';

const URL='https://6a5abd84ad8332e75f02a637.mockapi.io/productos';
@Injectable({
  providedIn: 'root',
})
export class ProdDataService {
  constructor(private http: HttpClient) {}

  public getAll(): Observable<Producto[]>{

    return this.http.get<Producto[]>(URL).pipe(
      tap((prds : Producto[])=>prds.forEach(prd=> prd.quantity=0))  
    );
  }
}
