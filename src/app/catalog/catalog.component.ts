import { Component, Input, OnInit } from '@angular/core';
import { Product } from '../../models/Product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';
import { ShoppingCartItem } from '../../models/ShoppingCartItem';
import { ProductDetailsComponent } from "../product-details/product-details.component";

@Component({
  selector: 'app-catalog',
  imports: [ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})

export class CatalogComponent implements OnInit {
  constructor(private cartService : CartService) { 

  }

  products: ShoppingCartItem[] = [];

  ngOnInit(): void {
    this.products = this.cartService.getProducts() ;
  }

  getAvailableProducts() {
    return this.products.filter(product => product.quantity > 0);
  }

  addToCart(product: Product) {
    this.cartService.addProduct(product);
  }

}