import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../models/Product';
import { ShoppingCartItem } from '../../../models/ShoppingCartItem';
import { CartService } from '../../services/cart.service';
import { ProductDetailsComponent } from "../product-details/product-details.component";
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent {
  products: Product[] = [];
  selectedProduct: Product | null = null;

  constructor(
    private cartService: CartService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:3000/api/products').subscribe({
      next: (apiProducts: any[]) => {
        this.products = apiProducts.map(p => {
          const product = new Product(
            '', '', '', '', 0, '' // Initialize with empty values
          );
          // Use setters to set the values
          product.productID = p._productID;
          product.productTitle = p._productTitle;
          product.prouctPrice = p._prouctPrice;
          product.productCategory = p._productCategory;
          product.productQuantity = p._productQuantity;
          product.image = p.imageUrl;
          return product;
        });
        console.log('Products loaded:', this.products);
      },
      error: (err: any) => {
        console.error('Error loading products:', err);
      }
    });
  }

  selectProduct(product: Product): void {
    this.selectedProduct = product;
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    if (this.selectedProduct?.productID === product.productID) {
      this.selectedProduct = null;
    }
  }

  get filteredProducts(): Product[] {
    return this.products.filter(product => product.productQuantity > 0);
  }
}