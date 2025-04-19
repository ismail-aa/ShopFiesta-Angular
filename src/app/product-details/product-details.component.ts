import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../../models/Product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})

export class ProductDetailsComponent {
  constructor(private cartService : CartService) {
    this.products = this.cartService.getProducts();
   }

  products: [] = [];

  ngOnInit(): void {
    this.products = this.cartService.getProducts() ;
  }

  @Input() product!: Product; // Input to receive the product details
  @Output() addToCart = new EventEmitter<Product>(); // Output to emit the product when added to cart

  onAddToCart() {
    this.addToCart.emit(this.product); // Emit the product object
  }
  
}