import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cart-item.model';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.scss']
})
export class CartItemComponent {
  @Input() cartItem!: CartItem;
  @Output() quantityChange = new EventEmitter<{ productId: number; quantity: number }>();
  @Output() removeItem = new EventEmitter<number>();

  onQuantityChange(value: string): void {
    const quantity = parseInt(value, 10);
    if (!isNaN(quantity)) {
      this.quantityChange.emit({ productId: this.cartItem.product.id, quantity });
    }
  }

  onRemove(): void {
    this.removeItem.emit(this.cartItem.product.id);
  }

  get subtotal(): number {
    return this.cartItem.product.price * this.cartItem.quantity;
  }
}
