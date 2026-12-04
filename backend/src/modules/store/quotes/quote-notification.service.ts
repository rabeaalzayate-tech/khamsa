import nodemailer, { Transporter } from 'nodemailer';
import { env } from '../../../config/env.config';

export interface QuoteNotificationPayload {
  quoteNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  budgetRange?: string | null;
  requirements: string;
  productName?: string | null;
  createdAt: Date;
}

export type QuoteNotificationResult = {
  quoteNumber: string;
  status: 'SENT' | 'SKIPPED_DUPLICATE' | 'SKIPPED_NO_PROVIDER' | 'SKIPPED_TEST_ENV' | 'FAILED';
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

export class QuoteNotificationService {
  private readonly sentQuotes = new Set<string>();
  private transporter: Transporter | null = null;

  private getTransporter(): Transporter | null {
    if (!env.SMTP_USER?.trim() || !env.SMTP_PASS?.trim() || !env.CONTACT_RECEIVER_EMAIL?.trim()) {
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

  private rememberQuote(quoteNumber: string): void {
    if (this.sentQuotes.size >= 5000) {
      const oldest = this.sentQuotes.values().next().value;
      if (oldest) this.sentQuotes.delete(oldest);
    }
    this.sentQuotes.add(quoteNumber);
  }

  async notifyNewQuote(
    payload: QuoteNotificationPayload,
  ): Promise<QuoteNotificationResult> {
    if (env.NODE_ENV === 'test') {
      return {
        quoteNumber: payload.quoteNumber,
        status: 'SKIPPED_TEST_ENV',
        attempts: 0,
      };
    }

    if (this.sentQuotes.has(payload.quoteNumber)) {
      console.info(
        JSON.stringify({
          event: 'store_quote_notification',
          quoteNumber: payload.quoteNumber,
          status: 'SKIPPED_DUPLICATE',
        }),
      );
      return {
        quoteNumber: payload.quoteNumber,
        status: 'SKIPPED_DUPLICATE',
        attempts: 0,
      };
    }

    const transporter = this.getTransporter();
    if (!transporter) {
      console.info(
        JSON.stringify({
          event: 'store_quote_notification',
          quoteNumber: payload.quoteNumber,
          status: 'SKIPPED_NO_PROVIDER',
        }),
      );
      return {
        quoteNumber: payload.quoteNumber,
        status: 'SKIPPED_NO_PROVIDER',
        attempts: 0,
      };
    }

    // Mark before sending to guarantee duplicate suppression on concurrent retries
    this.rememberQuote(payload.quoteNumber);

    const safeName = escapeHtml(payload.customerName);
    const safeEmail = escapeHtml(payload.customerEmail);
    const safePhone = escapeHtml(payload.customerPhone);
    const safeCountry = escapeHtml(payload.customerCountry);
    const safeBudget = escapeHtml(payload.budgetRange || 'غير محدد');
    const safeProduct = escapeHtml(payload.productName || 'FiveCode Software Collection');
    const safeReqs = escapeHtml(payload.requirements);
    const formattedDate = payload.createdAt.toISOString();

    const html = `
      <div dir="rtl" style="font-family:Segoe UI,Arial,sans-serif;background:#0b0d13;color:#e2e8f0;padding:24px;">
        <div style="max-width:600px;margin:0 auto;background:#12151e;border:1px solid #2d3748;border-radius:16px;padding:24px;">
          <h2 style="color:#facc15;margin:0 0 12px 0;">طلب عرض سعر جديد — FiveCode Store</h2>
          <p style="margin:4px 0;"><strong>رقم الطلب:</strong> ${escapeHtml(payload.quoteNumber)}</p>
          <p style="margin:4px 0;"><strong>المنتج:</strong> ${safeProduct}</p>
          <p style="margin:4px 0;"><strong>العميل:</strong> ${safeName}</p>
          <p style="margin:4px 0;"><strong>البريد:</strong> ${safeEmail}</p>
          <p style="margin:4px 0;"><strong>الهاتف / واتساب:</strong> ${safePhone}</p>
          <p style="margin:4px 0;"><strong>الدولة:</strong> ${safeCountry}</p>
          <p style="margin:4px 0;"><strong>النموذج / الميزانية:</strong> ${safeBudget}</p>
          <p style="margin:4px 0;"><strong>التاريخ (UTC):</strong> ${formattedDate}</p>
          <div style="margin-top:16px;padding:12px;background:#0b0d13;border-right:3px solid #facc15;white-space:pre-wrap;">${safeReqs}</div>
        </div>
      </div>
    `;

    const maxAttempts = 2;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await transporter.sendMail({
          from: `"FiveCode Store Quotes" <${env.SMTP_USER}>`,
          to: env.CONTACT_RECEIVER_EMAIL,
          replyTo: payload.customerEmail,
          subject: `[FiveStore Quote ${payload.quoteNumber}] ${payload.productName || 'Software Inquiry'}`,
          text: `New FiveStore Quote ${payload.quoteNumber}\nCountry: ${payload.customerCountry}\nModel/Budget: ${payload.budgetRange || 'N/A'}\nDate: ${formattedDate}\n\n${payload.requirements}`,
          html,
        });

        console.info(
          JSON.stringify({
            event: 'store_quote_notification',
            quoteNumber: payload.quoteNumber,
            status: 'SENT',
            attempts: attempt,
          }),
        );
        return {
          quoteNumber: payload.quoteNumber,
          status: 'SENT',
          attempts: attempt,
        };
      } catch {
        if (attempt === maxAttempts) {
          this.sentQuotes.delete(payload.quoteNumber);
          console.warn(
            JSON.stringify({
              event: 'store_quote_notification',
              quoteNumber: payload.quoteNumber,
              status: 'FAILED',
              attempts: attempt,
            }),
          );
          return {
            quoteNumber: payload.quoteNumber,
            status: 'FAILED',
            attempts: attempt,
          };
        }
        await new Promise(resolve => setTimeout(resolve, 400));
      }
    }

    return {
      quoteNumber: payload.quoteNumber,
      status: 'FAILED',
      attempts: maxAttempts,
    };
  }
}

export const quoteNotificationService = new QuoteNotificationService();
