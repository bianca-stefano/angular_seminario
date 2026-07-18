import { Component, OnInit } from '@angular/core';
import { Producto } from './producto';
import { ProductoCart } from '../producto-cart';
import { ProdDataService } from '../prod-data-service';

@Component({
  selector: 'app-prod-list',
  standalone: false,
  templateUrl: './prod-list.html',
  styleUrl: './prod-list.css',
})
export class ProdList implements OnInit{

  productos: Producto []= [];
   
  constructor(private cart: ProductoCart,
    private pds: ProdDataService ) {}

  ngOnInit(): void {
    this.pds.getAll().subscribe(prods => this.productos= prods);

  }

  agregarAlCarrito(producto: Producto) : void {
    this.cart.agregarAlCarrito(producto);
    producto.stock -= producto.quantity;
    producto.quantity= 0;
  }

  maxReached(m: string) {
    alert(m);
  }

}
