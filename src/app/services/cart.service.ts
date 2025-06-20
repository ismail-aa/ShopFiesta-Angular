import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { ShoppingCart } from '../../models/ShoppingCart';
import { ShoppingCartItem } from '../../models/ShoppingCartItem';
import { Product } from '../../models/Product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:3000/api';
  private currentUser: any;
  private cartSubject = new BehaviorSubject<ShoppingCart>(new ShoppingCart());
  
  constructor(private http: HttpClient) {
  // Check if localStorage exists (browser-only)
    if (typeof localStorage !== 'undefined') {
      const userData = localStorage.getItem('currentUser');
      this.currentUser = userData ? JSON.parse(userData) : null;
    }
    this.loadCart();
  }

  getCart(): Observable<ShoppingCart> {
    return this.cartSubject.asObservable();
  }

  private loadCart(): void {
    if (!this.currentUser) return;
    
    this.http.get<ShoppingCartItem[]>(`${this.apiUrl}/cart/${this.currentUser.userId}`)
      .subscribe({
        next: (items) => {
          const cart = new ShoppingCart(items.map(item => 
            new ShoppingCartItem(item.itemProduct, item.quantity)
          ));
          this.cartSubject.next(cart);
        },
        error: (err) => {
          console.error('Error loading cart:', err);
        }
      });
  }

  addToCart(product: Product, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const newItem = new ShoppingCartItem(product, quantity);
    currentCart.addItem(newItem);
    this.updateServerCart(currentCart);
  }

  updateItemQuantity(productId: string, change: number): void {
    const currentCart = this.cartSubject.value;
    
    if (change > 0) {
      const item = currentCart.items.find(i => 
        i.itemProduct.productID === productId
      );
      if (item) {
        item.addQuantity(change);
      }
    } else {
      currentCart.removeItem(productId, Math.abs(change));
    }
    
    // Force recalculation
    currentCart.calculateTotal();
    this.updateServerCart(currentCart);
  }

  removeItem(productId: string): void {
    const currentCart = this.cartSubject.value;
    currentCart.removeItem(productId, Infinity);
    currentCart.calculateTotal();
    this.updateServerCart(currentCart);
  }

  clearCart(): void {
    const currentCart = this.cartSubject.value;
    currentCart.clearCart();
    this.updateServerCart(currentCart);
  }

  private updateServerCart(cart: ShoppingCart): void {
    if (!this.currentUser) return;
    
    // Convert items to server format
    const cartItems = cart.items.map(item => ({
      itemProduct: {
        _productID: item.itemProduct.productID,
        _productTitle: item.itemProduct.productTitle,
        _prouctPrice: item.itemProduct.prouctPrice,
        _productCategory: item.itemProduct.productCategory,
        _productQuantity: item.itemProduct.productQuantity,
        imageUrl: item.itemProduct.image
      },
      quantity: item.quantity
    }));
    
    this.http.post(`${this.apiUrl}/cart/${this.currentUser.userId}`, cartItems).subscribe({
      next: () => this.cartSubject.next(cart),
      error: (err) => console.error('Error updating cart:', err)
    });
  }

  getCartCount(): Observable<number> {
    return this.cartSubject.pipe(
      map(cart => cart.getItemCount())
    );
  }
}