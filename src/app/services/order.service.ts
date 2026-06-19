import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, firstValueFrom } from 'rxjs';
import {
  CompletedOrder,
  Order,
  OrderConfirmation,
  OrderProduct
} from '../models/order.model';
import { CartService } from './cart.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private confirmationSubject = new BehaviorSubject<OrderConfirmation | null>(null);
  confirmation$ = this.confirmationSubject.asObservable();
  private readonly completedOrdersKey = 'mystore_completed_orders';

  constructor(
    private http: HttpClient,
    private cartService: CartService
  ) {}

  private getCompletedOrdersList(): CompletedOrder[] {
    const stored = localStorage.getItem(this.completedOrdersKey);
    return stored ? JSON.parse(stored) as CompletedOrder[] : [];
  }

  private saveCompletedOrdersList(orders: CompletedOrder[]): void {
    localStorage.setItem(this.completedOrdersKey, JSON.stringify(orders));
  }

  createOrder(): Observable<Order> {
    const order: Order = {
      id: Math.floor(Math.random() * 9000) + 1000,
      user_id: 1,
      status: 'active'
    };
    return of(order);
  }

  addProductToOrder(orderId: number, productId: number, quantity: number): Observable<OrderProduct> {
    const op: OrderProduct = {
      order_id: orderId,
      product_id: productId,
      quantity
    };
    return of(op);
  }

  getCurrentOrder(userId: number): Observable<Order> {
    const order: Order = {
      id: Math.floor(Math.random() * 9000) + 1000,
      user_id: userId,
      status: 'active'
    };
    return of(order);
  }

  getCompletedOrders(userId: number): Observable<CompletedOrder[]> {
    const orders = this.getCompletedOrdersList().filter(o => o.user_id === userId);
    return of(orders);
  }

  async submitOrder(customerName: string): Promise<OrderConfirmation> {
    const cartItems = this.cartService.getCartItems();
    const total = this.cartService.getCartTotal();

    const order = await firstValueFrom(this.createOrder());
    if (!order?.id) {
      throw new Error('Failed to create order.');
    }

    for (const item of cartItems) {
      await firstValueFrom(
        this.addProductToOrder(order.id, item.product.id, item.quantity)
      );
    }

    // Save as completed order
    const completedOrders = this.getCompletedOrdersList();
    completedOrders.push({
      id: order.id,
      user_id: 1,
      status: 'completed',
      products: cartItems.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        category: item.product.category,
        description: item.product.description,
        imageUrl: item.product.imageUrl
      }))
    } as any);
    this.saveCompletedOrdersList(completedOrders);

    const confirmation: OrderConfirmation = {
      customerName,
      total,
      orderId: order.id
    };

    this.confirmationSubject.next(confirmation);
    this.cartService.clearCart();
    return confirmation;
  }

  getConfirmation(): OrderConfirmation | null {
    return this.confirmationSubject.getValue();
  }

  clearConfirmation(): void {
    this.confirmationSubject.next(null);
  }
}
