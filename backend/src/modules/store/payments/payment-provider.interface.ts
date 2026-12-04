import { StoreCurrency, StorePaymentMethod, StorePaymentStatus } from '../store.types';

export interface PaymentInitiationContext {
  orderNumber: string;
  amountMinor: number;
  currency: StoreCurrency;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: Array<{ productName: string; unitPriceMinor: number; quantity: number }>;
  whatsappNumber?: string;
}

export interface PaymentInitiationResult {
  method: StorePaymentMethod;
  status: StorePaymentStatus;
  redirectUrl?: string;
  metadata?: Record<string, unknown>;
}

export interface PaymentProvider {
  readonly method: StorePaymentMethod;
  initiatePayment(context: PaymentInitiationContext): Promise<PaymentInitiationResult>;
}
