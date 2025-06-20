import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product } from '../../models/Product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'http://localhost:3000/api'; // Hardcoded URL to avoid any interpolation issues

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<any[]>(`${this.apiUrl}/products`).pipe(
      map(products => products.map(product => new Product(
        product._productID,
        product._productTitle,
        product._prouctPrice,
        product._productCategory,
        product._productQuantity,
        product.imageUrl
      )))
    );
  }
}