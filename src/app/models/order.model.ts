import { Product } from './product.model';

export interface Order {
  id?: number;
  user_id?: number;
  status?: string;
}

export interface OrderProduct {
  order_id: number;
  product_id: number;
  quantity: number;
}

export interface CompletedOrder extends Order {
  products?: Product[];
}

export interface CheckoutData {
  fullName: string;
  address: string;
  creditCard: string;
}

export interface OrderConfirmation {
  customerName: string;
  total: number;
  orderId?: number;
}
