import { Component, OnInit } from '@angular/core';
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
  selectedProduct: Product | null = null;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.cartService.productSelected$.subscribe(product => {
      this.selectedProduct = product;
    });
  }
}