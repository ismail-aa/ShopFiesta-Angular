import { Injectable } from '@angular/core';
import { Product } from '../models/Product';
import { ShoppingCartItem } from '../models/ShoppingCartItem';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  private cartItems: Product[] = [];
  carts: Product[] = []

  constructor(private http:HttpClient) { }

  getProductsList() : Observable<Product[]> {
    return this.http.get<Product[]>("$(this.baseUrl)/products");
  }

  addToCart(product: Product){
    this.carts.push(product)
    this.http.post('api/cart', this.carts).subscribe(() => {
      console.log("Product :" + product.productTitle + " added to cart successfully!");
    })
  }

  /*addToCart(product: Product): void {

    const existingItem = this.cartItems.find(item => item.productID === product.productID);
    
    if (existingItem) {
      existingItem.productQuantity += 1;
    } else {
      const productCopy = new Product(
        product.productID,
        product.productTitle,
        product.prouctPrice,
        product.productCategory,
        1, // Start with quantity 1 in cart
        product.image
      );
      this.cartItems.push(productCopy);
    }
  }*/

  removeFromCart(productId: String): void {
    this.cartItems = this.cartItems.filter(item => item.productID !== productId);
  }

  getCartItems(): Product[] {
    return [...this.cartItems]; // Return a copy of the array
  }

  getCartCount(): number {
    return this.cartItems.reduce((total, item) => total + item.productQuantity, 0);
  }

  clearCart(): void {
    this.cartItems = [];
  }

  getTotalPrice(): string {
    const total = this.cartItems.reduce((sum, item) => {
      const price = parseFloat(item.prouctPrice.replace(' DH', '').trim());
      return sum + (price * item.productQuantity);
    }, 0);
    return `${total.toFixed(2)} DH`;
  }
}