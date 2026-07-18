import { Component } from '@angular/core';
import { ProductoCart } from '../producto-cart';
import { Producto } from '../prod-list/producto';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-carrito',
  standalone: false,
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  
  shopList$: Observable<Producto[]>;
  constructor(private cart: ProductoCart) {
    this.shopList$= cart.shopList.asObservable();
  }

  
}
