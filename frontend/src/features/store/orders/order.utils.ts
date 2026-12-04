import { formatMinorPrice, type StoreCurrency, type StoreProductType } from '../store.types';

export type StoreOrderStatus =
  | 'PENDING'
  | 'AWAITING_PAYMENT'
  | 'PAYMENT_UNDER_REVIEW'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'CANCELLED'
  | 'REFUNDED';

export type StorePaymentStatus =
  | 'PENDING'
  | 'UNDER_REVIEW'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED';

export type StorePaymentMethod =
  | 'WHATSAPP'
  | 'MANUAL_TRANSFER'
  | 'PAYMOB'
  | 'STRIPE'
  | 'PAYPAL';

export interface CustomerOrderItem {
  id: string;
  productId?: string | null;
  productName: string;
  productSlug: string;
  productType: StoreProductType;
  thumbnail?: string | null;
  quantity: number;
  unitPriceMinor: number;
  discountMinor: number;
  totalMinor: number;
  currency: StoreCurrency;
}

export interface CustomerOrderActivity {
  id: string;
  action: string;
  fromStatus?: string | null;
  toStatus?: string | null;
  createdAt: string;
}

export interface CustomerOrderPayment {
  id: string;
  method: StorePaymentMethod;
  status: StorePaymentStatus;
  reference?: string | null;
  notes?: string | null;
  verifiedAt?: string | null;
  createdAt: string;
}

export interface CustomerOrderDownloadSummary {
  id: string;
  productId: string;
  isActive: boolean;
  downloadCount: number;
  downloadLimit: number;
  expiresAt?: string | null;
}

export interface CustomerOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  notes?: string | null;
  currency: StoreCurrency;
  subtotalMinor: number;
  discountMinor: number;
  totalMinor: number;
  paymentMethod: StorePaymentMethod;
  paymentStatus: StorePaymentStatus;
  orderStatus: StoreOrderStatus;
  createdAt: string;
  updatedAt: string;
  items: CustomerOrderItem[];
  payments?: CustomerOrderPayment[];
  downloads?: CustomerOrderDownloadSummary[];
  activities?: CustomerOrderActivity[];
}

export interface CheckoutSubmitPayload {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  notes?: string;
  paymentMethod?: StorePaymentMethod;
  idempotencyKey?: string;
  analyticsSessionId?: string;
  items: Array<{ productId: string; quantity: number }>;
}

export interface CheckoutSubmitResponse {
  order: CustomerOrder;
  whatsappNumber: string;
  isDuplicateReplay: boolean;
}

export const ORDER_STATUS_LABELS: Record<StoreOrderStatus, string> = {
  PENDING: 'قيد التسجيل',
  AWAITING_PAYMENT: 'في انتظار الدفع',
  PAYMENT_UNDER_REVIEW: 'مراجعة الدفع',
  PROCESSING: 'جاري تجهيز الطلب',
  COMPLETED: 'مكتمل',
  CANCELLED: 'ملغي',
  REFUNDED: 'تم استرداد المبلغ',
};

export const PAYMENT_STATUS_LABELS: Record<StorePaymentStatus, string> = {
  PENDING: 'في انتظار الدفع',
  UNDER_REVIEW: 'قيد المراجعة',
  PAID: 'مدفوع',
  FAILED: 'فشل الدفع',
  REFUNDED: 'مسترد',
};

export function getOrderStatusBadgeVariant(
  status: StoreOrderStatus,
): 'primary' | 'warning' | 'success' | 'danger' | 'secondary' {
  switch (status) {
    case 'COMPLETED':
      return 'success';
    case 'PROCESSING':
      return 'primary';
    case 'AWAITING_PAYMENT':
    case 'PAYMENT_UNDER_REVIEW':
    case 'PENDING':
      return 'warning';
    case 'CANCELLED':
    case 'REFUNDED':
      return 'danger';
    default:
      return 'secondary';
  }
}

export function getPaymentStatusBadgeVariant(
  status: StorePaymentStatus,
): 'warning' | 'success' | 'danger' | 'secondary' {
  switch (status) {
    case 'PAID':
      return 'success';
    case 'PENDING':
    case 'UNDER_REVIEW':
      return 'warning';
    case 'FAILED':
    case 'REFUNDED':
      return 'danger';
    default:
      return 'secondary';
  }
}

export function normalizeWhatsAppNumber(rawNumber?: string | null): string | null {
  if (!rawNumber) return null;
  const digits = rawNumber.replace(/[^0-9]/g, '');
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

export function buildWhatsAppOrderMessage(order: CustomerOrder): string {
  const productsText = order.items
    .map((item, idx) => {
      const priceText = formatMinorPrice(item.unitPriceMinor, item.currency);
      return `${idx + 1}. ${item.productName}\nالسعر: ${priceText}\nالكمية: ${item.quantity}`;
    })
    .join('\n\n');

  const totalText = formatMinorPrice(order.totalMinor, order.currency);

  return [
    'مرحباً فريق خمسة برمجة بالبلدي 👋',
    '',
    'أرغب في استكمال عملية شراء جديدة.',
    '',
    `رقم الطلب: ${order.orderNumber}`,
    '',
    'بيانات العميل:',
    '',
    `الاسم: ${order.customerName}`,
    `البريد الإلكتروني: ${order.customerEmail}`,
    `رقم الواتساب: ${order.customerPhone}`,
    '',
    'المنتجات المطلوبة:',
    '',
    productsText,
    '',
    `الإجمالي النهائي: ${totalText}`,
    `العملة: ${order.currency}`,
    '',
    `حالة الطلب: ${ORDER_STATUS_LABELS[order.orderStatus] ?? 'في انتظار الدفع'}.`,
    '',
    'أرجو إرسال تفاصيل الدفع لاستكمال عملية الشراء.',
    '',
    'شكراً لكم.',
  ].join('\n');
}

export function buildWhatsAppClickToChatUrl(
  rawPhone: string | null | undefined,
  order: CustomerOrder,
): string | null {
  const phone = normalizeWhatsAppNumber(rawPhone);
  if (!phone) return null;
  const message = buildWhatsAppOrderMessage(order);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
