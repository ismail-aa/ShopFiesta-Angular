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
  inventoryItems: ShoppingCartItem[] = [
    new ShoppingCartItem(
      this.createProduct('P001', 'Tablette SAM 12 Pouce', '2334 DH'),
      15 // Initial stock
    ),
    new ShoppingCartItem(
      this.createProduct('P002', 'IPHONE 14 PRO', '13000 DH'),
      5 // Initial stock
    ),
    new ShoppingCartItem(
      this.createProduct('P003', 'SMART TV 42 P', '4000 DH'),
      20 // Initial stock
    ),
    new ShoppingCartItem(
      this.createProduct('P004', 'Laptop Dell XPS', '9000 DH'),
      8 // Initial stock
    ),
    new ShoppingCartItem(
      this.createProduct('P005', 'Wireless Headphones', '500 DH'),
      0 // Out of stock
    )
  ].filter(item => item.quantity > 0); // Filter out out-of-stock items

  constructor(private cartService: CartService) { }

  private createProduct(id: string, title: string, price: string): Product {
    const product = new Product(id);
    product.productTitle = title;
    product.prouctPrice = price; // Fixed typo from prouctPrice
    return product;
  }

  getQuantityClass(quantity: number): string {
    return quantity < 10 ? 'low-stock' : 'in-stock';
  }

  showDetails(product: Product): void {
    this.cartService.selectProduct(product);
  }

  addToCart(item: ShoppingCartItem): void {
    console.log('Adding to cart:', item.itemProduct); // Debug log
    this.cartService.addItem(item.itemProduct, 1);
    
    // Optional: Show visual feedback
    const button = event?.target as HTMLButtonElement;
    if (button) {
      button.textContent = 'Added!';
      setTimeout(() => button.textContent = 'Add to Cart', 1000);
    }
  }
}