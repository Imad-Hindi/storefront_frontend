import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderConfirmation } from '../../models/order.model';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-success',
  templateUrl: './order-success.component.html',
  styleUrls: ['./order-success.component.scss']
})
export class OrderSuccessComponent implements OnInit {
  confirmation: OrderConfirmation | null = null;

  constructor(
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.confirmation = this.orderService.getConfirmation();

    if (!this.confirmation) {
      this.router.navigate(['/products']);
    }
  }
}
