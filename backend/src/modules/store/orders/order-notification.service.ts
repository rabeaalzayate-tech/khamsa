import nodemailer, { Transporter } from 'nodemailer';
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

export type OrderNotificationResult = {
  event: OrderNotificationEvent;
  orderNumber: string;
  status:
    | 'SENT'
    | 'SKIPPED_DUPLICATE'
    | 'SKIPPED_NO_PROVIDER'
    | 'SKIPPED_TEST_ENV'
    | 'FAILED';
  attempts: number;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMinor(amountMinor: number, currency: string): string {
  const major = (amountMinor / 100).toLocaleString('en-US', {
    minimumFractionDigits: amountMinor % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return currency === 'USD' ? `$${major} USD` : `${major} EGP`;
}

export class OrderNotificationService {
  private readonly sentKeys = new Set<string>();
  private transporter: Transporter | null = null;

  private getTransporter(): Transporter | null {
    if (!env.SMTP_USER?.trim() || !env.SMTP_PASS?.trim()) {
      return null;
    }
    if (!this.transporter) {
      this.transporter = nodemailer.createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        secure: env.SMTP_SECURE,
        auth: {
          user: env.SMTP_USER.trim(),
          pass: env.SMTP_PASS.replace(/\s+/g, ''),
        },
      });
    }
    return this.transporter;
  }

  private rememberKey(key: string): void {
    if (this.sentKeys.size >= 5000) {
      const oldest = this.sentKeys.values().next().value;
      if (oldest) this.sentKeys.delete(oldest);
    }
    this.sentKeys.add(key);
  }

  private async sendWithRetry(params: {
    event: OrderNotificationEvent;
    orderNumber: string;
    dedupeKey: string;
    to: string;
    replyTo?: string;
    subject: string;
    text: string;
    html: string;
  }): Promise<OrderNotificationResult> {
    if (env.NODE_ENV === 'test') {
      return {
        event: params.event,
        orderNumber: params.orderNumber,
        status: 'SKIPPED_TEST_ENV',
        attempts: 0,
      };
    }

    if (this.sentKeys.has(params.dedupeKey)) {
      console.info(
        JSON.stringify({
          event: 'store_order_notification',
          notificationType: params.event,
          orderNumber: params.orderNumber,
          status: 'SKIPPED_DUPLICATE',
        }),
      );
      return {
        event: params.event,
        orderNumber: params.orderNumber,
        status: 'SKIPPED_DUPLICATE',
        attempts: 0,
      };
    }

    const transporter = this.getTransporter();
    if (!transporter || !params.to.trim()) {
      console.info(
        JSON.stringify({
          event: 'store_order_notification',
          notificationType: params.event,
          orderNumber: params.orderNumber,
          status: 'SKIPPED_NO_PROVIDER',
        }),
      );
      return {
        event: params.event,
        orderNumber: params.orderNumber,
        status: 'SKIPPED_NO_PROVIDER',
        attempts: 0,
      };
    }

    this.rememberKey(params.dedupeKey);

    const maxAttempts = 2;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await transporter.sendMail({
          from: `"FiveCode Store" <${env.SMTP_USER}>`,
          to: params.to.trim(),
          replyTo: params.replyTo,
          subject: params.subject,
          text: params.text,
          html: params.html,
        });

        console.info(
          JSON.stringify({
            event: 'store_order_notification',
            notificationType: params.event,
            orderNumber: params.orderNumber,
            status: 'SENT',
            attempts: attempt,
          }),
        );
        return {
          event: params.event,
          orderNumber: params.orderNumber,
          status: 'SENT',
          attempts: attempt,
        };
      } catch {
        if (attempt === maxAttempts) {
          this.sentKeys.delete(params.dedupeKey);
          console.warn(
            JSON.stringify({
              event: 'store_order_notification',
              notificationType: params.event,
              orderNumber: params.orderNumber,
              status: 'FAILED',
              attempts: attempt,
            }),
          );
          return {
            event: params.event,
            orderNumber: params.orderNumber,
            status: 'FAILED',
            attempts: attempt,
          };
        }
        await new Promise(resolve => setTimeout(resolve, 400));
      }
    }

    return {
      event: params.event,
      orderNumber: params.orderNumber,
      status: 'FAILED',
      attempts: maxAttempts,
    };
  }

  async notifyOrderCreated(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    const adminRecipient = env.CONTACT_RECEIVER_EMAIL?.trim() || '';
    const formattedTotal = formatMinor(payload.totalMinor, payload.currency);
    const itemsListHtml = (payload.items ?? [])
      .map(
        i =>
          `<li style="margin:4px 0;">${escapeHtml(i.productName)} &times; ${i.quantity} (${escapeHtml(formatMinor(i.totalMinor, payload.currency))})</li>`,
      )
      .join('');

    const html = `
      <div dir="rtl" style="font-family:Segoe UI,Arial,sans-serif;background:#0b0d13;color:#e2e8f0;padding:24px;">
        <div style="max-width:600px;margin:0 auto;background:#12151e;border:1px solid #2d3748;border-radius:16px;padding:24px;">
          <h2 style="color:#facc15;margin:0 0 12px 0;">طلب شراء جديد — FiveCode Store</h2>
          <p style="margin:4px 0;"><strong>رقم الطلب:</strong> ${escapeHtml(payload.orderNumber)}</p>
          <p style="margin:4px 0;"><strong>الإجمالي:</strong> ${escapeHtml(formattedTotal)}</p>
          <p style="margin:4px 0;"><strong>طريقة الدفع:</strong> ${escapeHtml(payload.paymentMethod)}</p>
          <p style="margin:4px 0;"><strong>العميل:</strong> ${escapeHtml(payload.customerName)}</p>
          <p style="margin:4px 0;"><strong>البريد:</strong> ${escapeHtml(payload.customerEmail)}</p>
          <p style="margin:4px 0;"><strong>الهاتف / واتساب:</strong> ${escapeHtml(payload.customerPhone)}</p>
          <p style="margin:4px 0;"><strong>الدولة:</strong> ${escapeHtml(payload.customerCountry)}</p>
          ${itemsListHtml ? `<ul style="margin:12px 0;padding-right:20px;">${itemsListHtml}</ul>` : ''}
        </div>
      </div>
    `;

    return this.sendWithRetry({
      event: 'ORDER_CREATED',
      orderNumber: payload.orderNumber,
      dedupeKey: `ORDER_CREATED:${payload.orderNumber}`,
      to: adminRecipient,
      replyTo: payload.customerEmail,
      subject: `[FiveStore Order ${payload.orderNumber}] New Order (${formattedTotal})`,
      text: `New FiveStore Order ${payload.orderNumber}\nTotal: ${formattedTotal}\nMethod: ${payload.paymentMethod}\nCountry: ${payload.customerCountry}`,
      html,
    });
  }

  async notifyPaymentProofSubmitted(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    const adminRecipient = env.CONTACT_RECEIVER_EMAIL?.trim() || '';
    const formattedTotal = formatMinor(payload.totalMinor, payload.currency);
    const ref = payload.paymentReference?.trim() || 'N/A';

    const html = `
      <div dir="rtl" style="font-family:Segoe UI,Arial,sans-serif;background:#0b0d13;color:#e2e8f0;padding:24px;">
        <div style="max-width:600px;margin:0 auto;background:#12151e;border:1px solid #2d3748;border-radius:16px;padding:24px;">
          <h2 style="color:#facc15;margin:0 0 12px 0;">إثبات دفع بانتظار المراجعة — FiveCode Store</h2>
          <p style="margin:4px 0;"><strong>رقم الطلب:</strong> ${escapeHtml(payload.orderNumber)}</p>
          <p style="margin:4px 0;"><strong>المبلغ:</strong> ${escapeHtml(formattedTotal)}</p>
          <p style="margin:4px 0;"><strong>طريقة الدفع:</strong> ${escapeHtml(payload.paymentMethod)}</p>
          <p style="margin:4px 0;"><strong>مرجع التحويل:</strong> ${escapeHtml(ref)}</p>
          <p style="margin:4px 0;"><strong>العميل:</strong> ${escapeHtml(payload.customerName)} (${escapeHtml(payload.customerPhone)})</p>
          <p style="margin:12px 0 0 0;color:#94a3b8;">يرجى مراجعة التحويل واعتماد الدفع من لوحة الإدارة.</p>
        </div>
      </div>
    `;

    return this.sendWithRetry({
      event: 'PAYMENT_PROOF_SUBMITTED',
      orderNumber: payload.orderNumber,
      dedupeKey: `PAYMENT_PROOF_SUBMITTED:${payload.orderNumber}:${ref}`,
      to: adminRecipient,
      replyTo: payload.customerEmail,
      subject: `[FiveStore Payment Review ${payload.orderNumber}] Ref: ${ref}`,
      text: `Payment proof submitted for ${payload.orderNumber}\nAmount: ${formattedTotal}\nMethod: ${payload.paymentMethod}\nReference: ${ref}`,
      html,
    });
  }

  async notifyPaymentConfirmed(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    const formattedTotal = formatMinor(payload.totalMinor, payload.currency);
    const purchasesUrl = `${env.CLIENT_URL.replace(/\/$/, '')}/FiveStore/account/purchases`;

    const html = `
      <div dir="rtl" style="font-family:Segoe UI,Arial,sans-serif;background:#0b0d13;color:#e2e8f0;padding:24px;">
        <div style="max-width:600px;margin:0 auto;background:#12151e;border:1px solid #10b981;border-radius:16px;padding:24px;">
          <h2 style="color:#34d399;margin:0 0 12px 0;">تم تأكيد الدفع بنجاح — FiveCode Store</h2>
          <p style="margin:6px 0;">أهلاً ${escapeHtml(payload.customerName)}،</p>
          <p style="margin:6px 0;">تمت مراجعة وتأكيد الدفع لطلبك رقم <strong>${escapeHtml(payload.orderNumber)}</strong> بقيمة <strong>${escapeHtml(formattedTotal)}</strong>.</p>
          <p style="margin:6px 0;">يمكنك الآن الوصول إلى مشترياتك وتنزيل ملفاتك وتراخيصك من بوابة مشترياتك:</p>
          <p style="margin:16px 0;">
            <a href="${escapeHtml(purchasesUrl)}" style="display:inline-block;background:#facc15;color:#0b0d13;font-weight:700;padding:12px 20px;border-radius:10px;text-decoration:none;">افتح مشترياتي وتنزيلاتي</a>
          </p>
        </div>
      </div>
    `;

    return this.sendWithRetry({
      event: 'PAYMENT_CONFIRMED',
      orderNumber: payload.orderNumber,
      dedupeKey: `PAYMENT_CONFIRMED:${payload.orderNumber}`,
      to: payload.customerEmail,
      subject: `[FiveCode Store] تم تأكيد الدفع للطلب ${payload.orderNumber}`,
      text: `Your payment for FiveCode Store order ${payload.orderNumber} (${formattedTotal}) has been confirmed. Access your purchases at: ${purchasesUrl}`,
      html,
    });
  }

  async notifyPaymentRejected(
    payload: OrderNotificationPayload,
  ): Promise<OrderNotificationResult> {
    const reasonText = payload.reason?.trim() || 'يرجى التواصل معنا عبر واتساب لمراجعة تفاصيل التحويل.';
    const trackUrl = `${env.CLIENT_URL.replace(/\/$/, '')}/FiveStore/orders/track`;

    const html = `
      <div dir="rtl" style="font-family:Segoe UI,Arial,sans-serif;background:#0b0d13;color:#e2e8f0;padding:24px;">
        <div style="max-width:600px;margin:0 auto;background:#12151e;border:1px solid #ef4444;border-radius:16px;padding:24px;">
          <h2 style="color:#f87171;margin:0 0 12px 0;">تحديث حول الدفع للطلب ${escapeHtml(payload.orderNumber)}</h2>
          <p style="margin:6px 0;">أهلاً ${escapeHtml(payload.customerName)}،</p>
          <p style="margin:6px 0;">تعذر تأكيد الدفع لطلبك رقم <strong>${escapeHtml(payload.orderNumber)}</strong>.</p>
          <div style="margin:12px 0;padding:12px;background:#0b0d13;border-right:3px solid #ef4444;">${escapeHtml(reasonText)}</div>
          <p style="margin:12px 0 0 0;">يمكنك مراجعة حالة الطلب وإعادة إرسال بيانات التحويل أو التواصل معنا عبر واتساب من خلال صفحة متابعة الطلب: <a href="${escapeHtml(trackUrl)}" style="color:#facc15;">${escapeHtml(trackUrl)}</a></p>
        </div>
      </div>
    `;

    return this.sendWithRetry({
      event: 'PAYMENT_REJECTED',
      orderNumber: payload.orderNumber,
      dedupeKey: `PAYMENT_REJECTED:${payload.orderNumber}:${reasonText.slice(0, 40)}`,
      to: payload.customerEmail,
      subject: `[FiveCode Store] تحديث حول الدفع للطلب ${payload.orderNumber}`,
      text: `Payment for FiveCode Store order ${payload.orderNumber} could not be confirmed. Reason: ${reasonText}`,
      html,
    });
  }
}

export const orderNotificationService = new OrderNotificationService();
