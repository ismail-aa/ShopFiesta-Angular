import { Injectable } from '@angular/core';
import { Product } from '../models/Product';
import { ShoppingCartItem } from '../models/ShoppingCartItem';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: ShoppingCartItem[] = [];
  private productSelectedSource = new Subject<Product>();
  
  // Observable for product selection
  productSelected$ = this.productSelectedSource.asObservable();

  constructor() { }

  addItem(product: Product, quantity: number = 1): void {
    console.log('Service received:', product); // Debug log
    const existingItem = this.cartItems.find(item => 
      item.itemProduct.productID === product.productID);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cartItems.push(new ShoppingCartItem(product, quantity));
    }
  }

  removeItem(product: Product, quantity: number = 1): void {
    const existingItem = this.cartItems.find(item => 
      item.itemProduct.productID === product.productID);
    
    if (existingItem) {
      existingItem.quantity -= quantity;
      if (existingItem.quantity <= 0) {
        this.cartItems = this.cartItems.filter(item => 
          item.itemProduct.productID !== product.productID);
      }
    }
  }

  getItems(): ShoppingCartItem[] {
    return this.cartItems;
  }

  // Method to emit when a product is selected for details
  selectProduct(product: Product): void {
    this.productSelectedSource.next(product);
  }
}