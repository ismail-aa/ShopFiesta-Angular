import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // Added imports
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../../models/Product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  categories: string[] = [];
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string | null = null;
  selectedProduct: Product | null = null;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object // Injected PLATFORM_ID
  ) {}

  // SAFE localStorage access
  get isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('currentUser') !== null;
    }
    return false; // Default for server-side
  }

  // SAFE localStorage access
  get currentUser(): any {
    if (isPlatformBrowser(this.platformId)) {
      const user = localStorage.getItem('currentUser');
      return user ? JSON.parse(user) : null;
    }
    return null; // Default for server-side
  }

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = this.getAvailableProducts(products);
        // Generate unique categories from products
        this.categories = this.getUniqueCategories(products);
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }

  getUniqueCategories(products: Product[]): string[] {
    const categories = new Set<string>();
    products.forEach(product => {
      if (product.productCategory) {
        categories.add(product.productCategory.toString());
      }
    });
    return Array.from(categories).sort((a, b) => 
      a.localeCompare(b, undefined, { sensitivity: 'base' })
    );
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