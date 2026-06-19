import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<{ product: Product; quantity: number }>();

  quantity = 1;
  quantityOptions = Array.from({ length: 10 }, (_, i) => i + 1);

  onAddToCart(): void {
    this.addToCart.emit({ product: this.product, quantity: this.quantity });
  }
}
