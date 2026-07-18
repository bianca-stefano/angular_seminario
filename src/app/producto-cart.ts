import { Injectable } from '@angular/core';
import { Producto } from './prod-list/producto';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductoCart {

  //maneja la logica del servicio

  private _shopList: Producto[]= [];
  shopList: BehaviorSubject<Producto[]> = new BehaviorSubject(this._shopList);

   constructor () { }

  agregarAlCarrito(producto: Producto) {
    let item =this._shopList.find((v1)=>v1.nombre == producto.nombre);
    if(!item) {
      this._shopList.push({... producto});
    } else {
      item.quantity += producto.quantity;
    }
    this.shopList.next(this._shopList);
    //this.shopList.push(producto);
  }
  
}
