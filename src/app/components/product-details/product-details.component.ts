import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Product } from '../../../models/Product';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  @Input() product!: Product;
  @Output() buy = new EventEmitter<Product>();
  @Output() close = new EventEmitter<void>();
  
  // For standalone access
  standaloneProduct: Product | null = null;
  isLoading = false;

  constructor(
    private cartService: CartService,
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // Check if we're in standalone mode (accessed via URL)
    if (!this.product) {
      this.isLoading = true;
      this.route.queryParams.subscribe(params => {
        const productId = params['productid'];
        if (productId) {
          this.loadStandaloneProduct(productId);
        }
      });
    }
  }

  private loadStandaloneProduct(productId: string): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        const foundProduct = products.find(p => p.productID === productId);
        if (foundProduct) {
          this.standaloneProduct = foundProduct;
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading product:', err);
        this.isLoading = false;
      }
    });
  }

  onBuy(): void {
    const productToBuy = this.product || this.standaloneProduct;
    if (productToBuy && !this.isOutOfStock(productToBuy)) {
      this.cartService.addToCart(productToBuy);
      this.buy.emit(productToBuy);
      this.onClose();
    }
  }

  onClose(): void {
    this.close.emit();
  }

  isOutOfStock(product: Product): boolean {
    return product.productQuantity <= 0;
  }

  getDisplayProduct(): Product | null {
    return this.product || this.standaloneProduct;
  }
}