import { Component, EventEmitter, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CheckoutData } from '../../models/order.model';

@Component({
  selector: 'app-checkout-form',
  templateUrl: './checkout-form.component.html',
  styleUrls: ['./checkout-form.component.scss']
})
export class CheckoutFormComponent {
  @Output() checkoutSubmit = new EventEmitter<CheckoutData>();

  checkoutData: CheckoutData = {
    fullName: '',
    address: '',
    creditCard: ''
  };

  submitting = false;

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    this.submitting = true;
    this.checkoutSubmit.emit({ ...this.checkoutData });
  }

  resetSubmitting(): void {
    this.submitting = false;
  }

  isCreditCardValid(): boolean {
    return /^\d{16}$/.test(this.checkoutData.creditCard.replace(/\s/g, ''));
  }
}
