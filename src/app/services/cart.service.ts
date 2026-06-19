import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly storageKey = 'mystore_cart';
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() { }

  getCartItems(): CartItem[] {
    return this.cartItemsSubject.getValue();
  }

  getCartItems$(): Observable<CartItem[]> {
    return this.cartItems$;
  }

  getCartCount$(): Observable<number> {
    return this.cartItems$.pipe(
      map((items) => items.reduce((total, item) => total + item.quantity, 0))
    );
  }

  getCartTotal$(): Observable<number> {
    return this.cartItems$.pipe(
      map((items) => this.calculateTotal(items))
    );
  }

  getCartTotal(): number {
    return this.calculateTotal(this.getCartItems());
  }

  addToCart(product: Product, quantity: number): void {
    const items = [...this.getCartItems()];
    const existingIndex = items.findIndex((item) => item.product.id === product.id);

    if (existingIndex > -1) {
      items[existingIndex] = {
        ...items[existingIndex],
        quantity: Number(items[existingIndex].quantity) + Number(quantity)
      };
    } else {
      items.push({ product, quantity });
    }

    this.updateCart(items);
  }

  removeFromCart(productId: number): void {
    const items = this.getCartItems().filter((item) => item.product.id !== productId);
    this.updateCart(items);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity < 1) {
      this.removeFromCart(productId);
      return;
    }

    const items = this.getCartItems().map((item) =>
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.updateCart(items);
  }

  clearCart(): void {
    this.updateCart([]);
  }

  private calculateTotal(items: CartItem[]): number {
    return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  private updateCart(items: CartItem[]): void {
    this.cartItemsSubject.next(items);
    this.saveToStorage(items);
  }

  private loadFromStorage(): CartItem[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) as CartItem[] : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }
}
