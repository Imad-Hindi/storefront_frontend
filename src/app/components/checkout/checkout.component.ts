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
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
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
      if (items.length === 0) {
        this.router.navigate(['/cart']);
      }
    });
  }

  async onCheckoutSubmit(data: CheckoutData): Promise<void> {
    try {
      await this.orderService.submitOrder(data.fullName);
      this.router.navigate(['/success']);
    } catch {
      this.toastService.showError('Failed to place order. Please try again.');
      this.checkoutForm?.resetSubmitting();
    }
  }
}
