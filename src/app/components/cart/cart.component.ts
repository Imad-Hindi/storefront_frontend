import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CartItem } from '../../models/cart-item.model';
import { CheckoutData } from '../../models/order.model';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { ToastService } from '../../services/toast.service';
import { CheckoutFormComponent } from '../checkout-form/checkout-form.component';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  @ViewChild(CheckoutFormComponent) checkoutForm!: CheckoutFormComponent;

  cartItems$: Observable<CartItem[]>;
  cartTotal$: Observable<number>;
  cartItems: CartItem[] = [];

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
    private toastService: ToastService,
    private router: Router
  ) {
    this.cartItems$ = this.cartService.getCartItems$();
    this.cartTotal$ = this.cartService.getCartTotal$();
  }

  ngOnInit(): void {
    this.cartItems$.subscribe((items) => {
      this.cartItems = items;
    });
  }

  onQuantityChange(event: { productId: number; quantity: number }): void {
    this.cartService.updateQuantity(event.productId, event.quantity);
  }

  onRemoveItem(productId: number): void {
    this.cartService.removeFromCart(productId);
    this.toastService.showInfo('Item removed from cart.');
  }

  async onCheckoutSubmit(data: CheckoutData): Promise<void> {
    if (this.cartItems.length === 0) {
      this.toastService.showError('Your cart is empty.');
      this.checkoutForm?.resetSubmitting();
      return;
    }

    try {
      await this.orderService.submitOrder(data.fullName);
      this.router.navigate(['/success']);
    } catch {
      this.toastService.showError('Failed to place order. Please try again.');
      this.checkoutForm?.resetSubmitting();
    }
  }
}
