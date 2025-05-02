import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/Product';
import { ShoppingCartItem } from '../../models/ShoppingCartItem';
import { CartService } from '../cart.service';
import { ProductDetailsComponent } from "../product-details/product-details.component";

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule,ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent {
  /*products: Product[] = [
    new Product("Tablette", "Tablette SAM 12 Pouce", "2334 DHS", "Tablette", 15,"assets/images/tablet.jpg"),
    new Product("Iphone", "IPHONE 14 PRO", "13000 DHS", "Iphone" , 5,"assets/images/iphone.jpg"),
    new Product("TV", "SMART TV 42 P", "4000 DHS", "TV" , 20,"assets/images/tv.jpg"),
    new Product("Laptop", "Laptop Dell XPS", "9000 DHS", "Laptop" , 5,"assets/images/laptop.jpg"),
    new Product("Headphone", "Wireless Headphones", "500 DHS", "Headphones" , 0,"assets/images/screen.jpg"),
  ]*/
  products: Product[] = [];

  ngOnInit(): void {
    this.cartService.getProductsList().subscribe({
      next: (products) => {
        this.products = products;
        console.log('Products loaded:', products);
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }

  selectedProduct: Product | null = null;

  constructor(private cartService: CartService) {}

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