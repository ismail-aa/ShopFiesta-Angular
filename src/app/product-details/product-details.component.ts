import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../../models/Product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  ngOnInit(): void {
    // Any initialization logic can go here
  }
  
  @Input() product!: Product;
  @Output() buy = new EventEmitter<Product>();
  @Output() close = new EventEmitter<void>();

  constructor(private cartService: CartService) {}

  onBuy(): void {
    if (!this.isOutOfStock) {
      this.cartService.addToCart(this.product);
      this.buy.emit(this.product);
      this.onClose();
    }
  }

  onClose(): void {
    this.close.emit();
  }

  get isOutOfStock(): boolean {
    return this.product.productQuantity <= 0;
  }
}