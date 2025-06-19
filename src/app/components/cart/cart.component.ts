import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ShoppingCart } from '../../../models/ShoppingCart';
import { ShoppingCartItem } from '../../../models/ShoppingCartItem';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  cart: ShoppingCart = new ShoppingCart();
  isLoading = true;
  currentUser: any;

  constructor(
    private cartService: CartService,
    private router: Router,
    private http: HttpClient
  ) {
    if (typeof localStorage !== 'undefined') {
      const userData = localStorage.getItem('currentUser');
      this.currentUser = userData ? JSON.parse(userData) : null;
    }
  }

  ngOnInit(): void {
    this.cartService.getCart().subscribe({
      next: (cart) => {
        this.cart = cart;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading cart:', err);
        this.isLoading = false;
      }
    });
  }

  updateQuantity(item: ShoppingCartItem, change: number): void {
    this.cartService.updateItemQuantity(
      item.itemProduct.productID.toString(), // Convert to string if needed
      change
    );
  }

  removeItem(productId: string): void {
      this.cartService.removeItem(productId);
  }

  checkout(): void {
    if (!this.currentUser) {
      alert('Please login to checkout');
      return;
    }

    this.http.post(`http://localhost:3000/api/checkout/${this.currentUser.userId}`, this.cart.items)
      .subscribe({
        next: () => {
          alert('Order completed successfully!');
          this.cartService.clearCart();
          this.router.navigate(['/catalog']);
        },
        error: (err) => {
          alert(`Checkout error: ${err.error?.error || err.message}`);
        }
      });
  }

  get isCartEmpty(): boolean {
    return this.cart.items.length === 0;
  }
}