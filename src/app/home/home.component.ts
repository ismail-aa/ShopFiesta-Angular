import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../../models/Product';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  categories = ['Laptop', 'TV', 'Iphone', 'Headphones', 'Tablette'];
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string | null = null;
  selectedProduct: Product | null = null;
  
  get isLoggedIn(): boolean {
    return localStorage.getItem('currentUser') !== null;
  }

  get currentUser(): any {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = this.getAvailableProducts(products);
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }

  getAvailableProducts(products: Product[]): Product[] {
    return products.filter(product => product.productQuantity > 0);
  }

  filterByCategory(category: string | null): void {
    this.selectedCategory = category;
    if (!category) {
      this.filteredProducts = this.getAvailableProducts(this.products);
    } else {
      this.filteredProducts = this.getAvailableProducts(
        this.products.filter(p => p.productCategory === category)
      );
    }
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

  viewProductDetails(product: Product): void {
    this.router.navigate(['/product-details'], { 
      queryParams: { productid: product.productID } 
    });
  }
}