import { StorePaymentMethod, StorePaymentStatus } from '../store.types';
import {
  PaymentInitiationContext,
  PaymentInitiationResult,
  PaymentProvider,
} from './payment-provider.interface';

export class WhatsAppPaymentProvider implements PaymentProvider {
  readonly method = StorePaymentMethod.WHATSAPP;

  async initiatePayment(
    context: PaymentInitiationContext,
  ): Promise<PaymentInitiationResult> {
    // Opening WhatsApp NEVER confirms payment. Order stays PENDING.
    return {
      method: this.method,
      status: StorePaymentStatus.PENDING,
      metadata: {
        whatsappNumber: context.whatsappNumber || '',
        orderNumber: context.orderNumber,
      },
    };
  }
}
