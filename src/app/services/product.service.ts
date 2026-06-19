import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { Product } from '../models/product.model';

interface JsonProduct {
  id: number;
  name: string;
  price: number;
  url: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly dataUrl = 'assets/data.json';
  private productsCache$?: Observable<Product[]>;

  constructor(private http: HttpClient) {}

  private mapCategory(name: string): string {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('book')) return 'Books';
    if (lowerName.includes('headphone')) return 'Electronics';
    if (lowerName.includes('backpack')) return 'Accessories';
    if (lowerName.includes('glasses')) return 'Accessories';
    if (lowerName.includes('cup')) return 'Kitchen';
    if (lowerName.includes('shirt')) return 'Apparel';
    return 'General';
  }

  getProducts(): Observable<Product[]> {
    if (!this.productsCache$) {
      this.productsCache$ = this.http.get<JsonProduct[]>(this.dataUrl).pipe(
        map(products => products.map(p => ({
          id: p.id,
          name: p.name,
          price: p.price,
          category: this.mapCategory(p.name),
          description: p.description,
          imageUrl: p.url
        }))),
        shareReplay(1)
      );
    }
    return this.productsCache$;
  }

  getProductById(id: number): Observable<Product> {
    return this.getProducts().pipe(
      map(products => {
        const product = products.find(p => p.id === id);
        if (!product) {
          throw new Error(`Product with id ${id} not found`);
        }
        return product;
      })
    );
  }

  getTopProducts(): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.slice(0, 3))
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.category.toLowerCase() === category.toLowerCase()))
    );
  }
}
