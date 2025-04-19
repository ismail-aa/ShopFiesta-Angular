import { Injectable } from '@angular/core';
import { Product } from '../models/Product';
import { ShoppingCartItem } from '../models/ShoppingCartItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor() { }

  private cart: Product[] = [];

  private listProduct: Product[] = [];

  //addproductitem
  addProduct(product: Product) {
    const existingProductIndex = this.cart.findIndex(item => item.productID === product.productID);
    if (existingProductIndex !== -1) {
      this.cart[existingProductIndex].quantity += product.quantity;
    } else {
      this.cart.push(product);
    }
  }

  getShoppingCart() {
    return this.cart;
  }

  getProducts():  Product[] {
    this.listProduct.push(new Product("id1"))
    this.listProduct.push(new Product("id2"))
    return this.listProduct;
  }

}