import { env } from '../../../config/env.config';

export interface OrderNotificationItem {
  productName: string;
  quantity: number;
  totalMinor: number;
}

export interface OrderNotificationPayload {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  currency: string;
  totalMinor: number;
  paymentMethod: string;
  paymentReference?: string | null;
  reason?: string | null;
  items?: OrderNotificationItem[];
  createdAt?: Date;
}

export type OrderNotificationEvent =
  | 'ORDER_CREATED'
  | 'PAYMENT_PROOF_SUBMITTED'
  | 'PAYMENT_CONFIRMED'
  | 'PAYMENT_REJECTED';

export interface OrderNotificationChannelResult {
  channel: string;
  status: 'RECORDED' | 'SKIPPED_TEST_ENV' | 'FAILED';
}

export interface OrderNotificationResult {
  event: OrderNotificationEvent;
  orderNumber: string;
  channels: OrderNotificationChannelResult[];
}

/**
 * Extensible channel contract so future channels (e.g. WhatsApp Business API,
 * Push, or Email/SMTP) can be plugged in via registerChannel() without
 * modifying StoreOrderService or StorePaymentService.
 *
 * Current Policy (NO SMTP): Only the in-app channel is registered.
 */
export interface OrderNotificationChannel {
  readonly name: string;
  dispatch(
    event: OrderNotificationEvent,
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationChannelResult>;
}

class InAppOrderNotificationChannel implements OrderNotificationChannel {
  readonly name = 'in_app';

  async dispatch(
    event: OrderNotificationEvent,
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationChannelResult> {
    if (env.NODE_ENV === 'test') {
      return { channel: this.name, status: 'SKIPPED_TEST_ENV' };
    }

    // PII-free structured audit log; persistent state lives in StoreOrder & StoreOrderActivity
    console.info(
      JSON.stringify({
        event: 'store_order_in_app_notification',
        notificationType: event,
        orderNumber: payload.orderNumber,
        currency: payload.currency,
        totalMinor: payload.totalMinor,
        paymentMethod: payload.paymentMethod,
        hasReference: Boolean(payload.paymentReference),
      }),
    );

    return { channel: this.name, status: 'RECORDED' };
  }
}

export class OrderNotificationService {
  private readonly channels: OrderNotificationChannel[] = [
    new InAppOrderNotificationChannel(),
  ];

  registerChannel(channel: OrderNotificationChannel): void {
    if (!this.channels.some(c => c.name === channel.name)) {
      this.channels.push(channel);
    }
  }

  private async dispatchAll(
    event: OrderNotificationEvent,
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    const results: OrderNotificationChannelResult[] = [];
    for (const channel of this.channels) {
      try {
        results.push(await channel.dispatch(event, payload));
      } catch {
        results.push({ channel: channel.name, status: 'FAILED' });
      }
    }
    return {
      event,
      orderNumber: payload.orderNumber,
      channels: results,
    };
  }

  async notifyOrderCreated(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    return this.dispatchAll('ORDER_CREATED', payload);
  }

  async notifyPaymentProofSubmitted(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    return this.dispatchAll('PAYMENT_PROOF_SUBMITTED', payload);
  }

  async notifyPaymentConfirmed(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    return this.dispatchAll('PAYMENT_CONFIRMED', payload);
  }

  async notifyPaymentRejected(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    return this.dispatchAll('PAYMENT_REJECTED', payload);
  }
}

export const orderNotificationService = new OrderNotificationService();
