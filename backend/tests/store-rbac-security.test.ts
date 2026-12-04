import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import type { Server } from 'http';
import bcrypt from 'bcryptjs';

const VALID_ORIGIN = 'http://localhost:3000';
const EVIL_ORIGIN = 'https://evil-attacker.example';

const UUID_ADMIN = '11111111-1111-4111-8111-111111111111';
const UUID_EDITOR = '22222222-2222-4222-8222-222222222222';
const UUID_INACTIVE = '33333333-3333-4333-8333-333333333333';
const UUID_CAT = '44444444-4444-4444-8444-444444444444';
const UUID_PROD = '55555555-5555-4555-8555-555555555555';
const UUID_ORDER_A = '66666666-6666-4666-8666-666666666666';
const UUID_ORDER_B = '77777777-7777-4777-8777-777777777777';
const UUID_ORDER_MISMATCH = '88888888-8888-4888-8888-888888888888';

const state = vi.hoisted(() => ({
  users: new Map<string, any>(),
  categories: new Map<string, any>(),
  products: new Map<string, any>(),
  orders: new Map<string, any>(),
  payments: new Map<string, any>(),
  downloads: new Map<string, any>(),
  activities: [] as any[],
}));

vi.mock('../src/config/prisma.config', () => {
  const txClient: any = {
    user: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where.id) return state.users.get(where.id) ?? null;
        if (where.email) {
          for (const u of state.users.values()) {
            if (u.email === where.email) return u;
          }
        }
        return null;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const u = state.users.get(where.id);
        if (!u) return null;
        const updated = { ...u, ...data };
        state.users.set(where.id, updated);
        return updated;
      }),
      create: vi.fn(async ({ data }: any) => {
        const id = `99999999-9999-4999-8999-${String(Date.now()).slice(-12).padStart(12, '0')}`;
        const created = { id, ...data, createdAt: new Date(), updatedAt: new Date() };
        state.users.set(id, created);
        return created;
      }),
    },
    storeCategory: {
      findUnique: vi.fn(async ({ where }: any) => state.categories.get(where.id) ?? null),
      findMany: vi.fn(async () => Array.from(state.categories.values())),
    },
    storeProduct: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where.id) return state.products.get(where.id) ?? null;
        if (where.slug) {
          for (const p of state.products.values()) {
            if (p.slug === where.slug) return p;
          }
        }
        return null;
      }),
      findMany: vi.fn(async () => Array.from(state.products.values())),
      count: vi.fn(async () => state.products.size),
      update: vi.fn(async ({ where, data }: any) => {
        const p = state.products.get(where.id);
        if (!p) return null;
        const updated = { ...p, ...data };
        state.products.set(where.id, updated);
        return updated;
      }),
    },
    storeOrder: {
      findUnique: vi.fn(async ({ where }: any) => {
        let found: any = null;
        if (where.id) found = state.orders.get(where.id) ?? null;
        if (where.orderNumber) {
          for (const o of state.orders.values()) {
            if (o.orderNumber === where.orderNumber) {
              found = o;
              break;
            }
          }
        }
        if (!found) return null;
        const orderPayments = Array.from(state.payments.values()).filter(
          p => p.orderId === found.id,
        );
        const orderDownloads = Array.from(state.downloads.values()).filter(
          d => d.orderId === found.id,
        );
        return {
          ...found,
          payments: orderPayments,
          downloads: orderDownloads,
          items: found.items ?? [],
          activities: state.activities.filter(a => a.orderId === found.id),
        };
      }),
      findMany: vi.fn(async ({ where }: any) => {
        const all = Array.from(state.orders.values());
        if (where?.orderNumber?.in) {
          return all
            .filter(o => where.orderNumber.in.includes(o.orderNumber))
            .map(o => ({
              ...o,
              items: o.items ?? [],
              payments: Array.from(state.payments.values()).filter(p => p.orderId === o.id),
              downloads: Array.from(state.downloads.values()).filter(d => d.orderId === o.id),
            }));
        }
        return all;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const o = state.orders.get(where.id);
        if (!o) return null;
        const updated = { ...o, ...data };
        state.orders.set(where.id, updated);
        return updated;
      }),
    },
    storePayment: {
      update: vi.fn(async ({ where, data }: any) => {
        const p = state.payments.get(where.id);
        if (!p) return null;
        const updated = { ...p, ...data };
        state.payments.set(where.id, updated);
        return updated;
      }),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: `pay-${Date.now()}`, ...data, createdAt: new Date() };
        state.payments.set(rec.id, rec);
        return rec;
      }),
    },
    storeDownload: {
      upsert: vi.fn(async ({ create }: any) => {
        const rec = { id: `dl-${Date.now()}`, ...create };
        state.downloads.set(rec.id, rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const d = state.downloads.get(where.id);
        if (!d) return null;
        const updated = { ...d, ...data };
        state.downloads.set(where.id, updated);
        return updated;
      }),
    },
    storeOrderActivity: {
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: `act-${Date.now()}`, ...data, createdAt: new Date() };
        state.activities.push(rec);
        return rec;
      }),
    },
    storeAnalyticsEvent: {
      create: vi.fn(async ({ data }: any) => ({ id: `ev-${Date.now()}`, ...data })),
    },
    storeSettings: {
      findFirst: vi.fn(async () => ({
        id: 'settings-1',
        storeName: 'FiveCode Store',
        whatsappNumber: '201000000000',
        defaultCurrency: 'EGP',
        supportedCurrencies: ['EGP', 'USD'],
        orderNumberPrefix: 'FC',
        downloadExpiryDays: 30,
        maxDownloadAttempts: 5,
        isStoreAvailable: true,
      })),
    },
  };

  txClient.$connect = vi.fn(async () => undefined);
  txClient.$disconnect = vi.fn(async () => undefined);
  txClient.$transaction = vi.fn(async (fn: any) => fn(txClient));
  return { prisma: txClient };
});

import { createApp } from '../src/app';
import { signAccessToken } from '../src/utils/jwt.util';
import { UserRole } from '../src/types/common.types';
import {
  generateGuestOrderToken,
  hashGuestOrderToken,
} from '../src/modules/store/orders/guest-order-access.middleware';

describe('FiveCode Store — Complete RBAC, Ownership, IDOR & Session Security Suite', () => {
  let server: Server;
  let baseUrl: string;
  let adminToken: string;
  let editorToken: string;
  let inactiveToken: string;
  let tokenOrderA: string;
  let tokenOrderB: string;

  beforeAll(async () => {
    const hashedPassword = await bcrypt.hash('StrongPass!2026', 10);

    state.users.set(UUID_ADMIN, {
      id: UUID_ADMIN,
      name: 'Store Admin',
      email: 'admin@khamsaprogramming.com',
      password: hashedPassword,
      role: UserRole.ADMIN,
      isActive: true,
      createdAt: new Date(),
    });
    state.users.set(UUID_EDITOR, {
      id: UUID_EDITOR,
      name: 'Content Editor',
      email: 'editor@khamsaprogramming.com',
      password: hashedPassword,
      role: UserRole.EDITOR,
      isActive: true,
      createdAt: new Date(),
    });
    state.users.set(UUID_INACTIVE, {
      id: UUID_INACTIVE,
      name: 'Deactivated Admin',
      email: 'inactive@khamsaprogramming.com',
      password: hashedPassword,
      role: UserRole.ADMIN,
      isActive: false,
      createdAt: new Date(),
    });

    state.categories.set(UUID_CAT, {
      id: UUID_CAT,
      name: 'Templates',
      slug: 'templates',
      isActive: true,
    });

    state.products.set(UUID_PROD, {
      id: UUID_PROD,
      name: 'Secure Starter Kit',
      slug: 'secure-starter-kit',
      shortDescription: 'Original description',
      description: 'Full description',
      categoryId: UUID_CAT,
      productType: 'UI_TEMPLATE',
      deliveryType: 'INSTANT_DOWNLOAD',
      status: 'DRAFT',
      currency: 'EGP',
      originalPriceMinor: 50000,
      salePriceMinor: 40000,
      discountEndsAt: null,
      maxLicenses: 100,
      salesCount: 0,
      digitalFiles: [
        {
          id: 'file-1',
          key: 'products/test/kit.zip',
          filename: 'kit.zip',
          originalName: 'kit.zip',
          mimeType: 'application/zip',
          size: 2048,
          version: '1.0.0',
          uploadedAt: new Date().toISOString(),
        },
      ],
    });

    tokenOrderA = generateGuestOrderToken();
    tokenOrderB = generateGuestOrderToken();

    state.orders.set(UUID_ORDER_A, {
      id: UUID_ORDER_A,
      orderNumber: 'FC-2026-000101',
      customerName: 'Customer A',
      customerEmail: 'customera@example.com',
      customerPhone: '+201000000101',
      customerCountry: 'Egypt',
      currency: 'EGP',
      subtotalMinor: 40000,
      discountMinor: 0,
      totalMinor: 40000,
      paymentMethod: 'WHATSAPP',
      paymentStatus: 'PENDING',
      orderStatus: 'AWAITING_PAYMENT',
      accessTokenHash: hashGuestOrderToken(tokenOrderA),
      tokenExpiresAt: new Date(Date.now() + 86400000),
      tokenRevokedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      items: [
        {
          id: 'item-a',
          productId: UUID_PROD,
          productName: 'Secure Starter Kit',
          productSlug: 'secure-starter-kit',
          quantity: 1,
          unitPriceMinor: 40000,
          totalMinor: 40000,
          currency: 'EGP',
          product: state.products.get(UUID_PROD),
        },
      ],
    });
    state.payments.set('pay-a', {
      id: 'pay-a',
      orderId: UUID_ORDER_A,
      method: 'WHATSAPP',
      amountMinor: 40000,
      currency: 'EGP',
      status: 'PENDING',
      reference: null,
      notes: null,
      createdAt: new Date(),
    });

    state.orders.set(UUID_ORDER_B, {
      id: UUID_ORDER_B,
      orderNumber: 'FC-2026-000102',
      customerName: 'Customer B',
      customerEmail: 'customerb@example.com',
      customerPhone: '+201000000102',
      customerCountry: 'Egypt',
      currency: 'EGP',
      subtotalMinor: 40000,
      discountMinor: 0,
      totalMinor: 40000,
      paymentMethod: 'WHATSAPP',
      paymentStatus: 'PAID',
      orderStatus: 'PROCESSING',
      accessTokenHash: hashGuestOrderToken(tokenOrderB),
      tokenExpiresAt: new Date(Date.now() + 86400000),
      tokenRevokedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      items: [],
    });
    state.downloads.set('dl-b', {
      id: 'dl-b',
      orderId: UUID_ORDER_B,
      productId: UUID_PROD,
      isActive: true,
      downloadCount: 5, // exhausted limit
      downloadLimit: 5,
      expiresAt: new Date(Date.now() + 86400000),
      files: state.products.get(UUID_PROD).digitalFiles,
      product: state.products.get(UUID_PROD),
    });

    state.orders.set(UUID_ORDER_MISMATCH, {
      id: UUID_ORDER_MISMATCH,
      orderNumber: 'FC-2026-000103',
      customerName: 'Mismatch Order',
      customerEmail: 'mismatch@example.com',
      customerPhone: '+201000000103',
      customerCountry: 'Egypt',
      currency: 'EGP',
      subtotalMinor: 40000,
      discountMinor: 0,
      totalMinor: 40000,
      paymentMethod: 'WHATSAPP',
      paymentStatus: 'UNDER_REVIEW',
      orderStatus: 'PAYMENT_UNDER_REVIEW',
      accessTokenHash: hashGuestOrderToken(generateGuestOrderToken()),
      tokenExpiresAt: new Date(Date.now() + 86400000),
      tokenRevokedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      items: [],
    });
    state.payments.set('pay-mismatch', {
      id: 'pay-mismatch',
      orderId: UUID_ORDER_MISMATCH,
      method: 'WHATSAPP',
      amountMinor: 10000, // mismatched amount!
      currency: 'EGP',
      status: 'UNDER_REVIEW',
      reference: 'TAMPERED-AMT',
      createdAt: new Date(),
    });

    adminToken = signAccessToken({
      userId: UUID_ADMIN,
      email: 'admin@khamsaprogramming.com',
      role: UserRole.ADMIN,
    });
    editorToken = signAccessToken({
      userId: UUID_EDITOR,
      email: 'editor@khamsaprogramming.com',
      role: UserRole.EDITOR,
    });
    inactiveToken = signAccessToken({
      userId: UUID_INACTIVE,
      email: 'inactive@khamsaprogramming.com',
      role: UserRole.ADMIN,
    });

    const app = createApp();
    server = await new Promise<Server>(resolve => {
      const s = app.listen(0, '127.0.0.1', () => resolve(s));
    });
    const addr = server.address() as { port: number };
    baseUrl = `http://127.0.0.1:${addr.port}/api/v1`;
  });

  afterAll(async () => {
    await new Promise<void>(resolve => server.close(() => resolve()));
  });

  it('1. Blocks unauthenticated Guests from all sensitive Admin endpoints (401)', async () => {
    const endpoints = [
      '/admin/store/orders',
      '/admin/store/orders/notifications',
      '/admin/store/payments',
      '/admin/store/settings',
      '/admin/store/quotes',
      '/admin/store/customers',
      '/admin/store/analytics',
      '/admin/users',
    ];
    for (const ep of endpoints) {
      const res = await fetch(`${baseUrl}${ep}`);
      expect(res.status, `Expected 401 for guest on ${ep}`).toBe(401);
    }
  });

  it('2. Supports Login, Refresh, Logout & immediately blocks Deactivated Accounts (403)', async () => {
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@khamsaprogramming.com',
        password: 'StrongPass!2026',
      }),
    });
    expect(loginRes.status).toBe(200);
    const setCookies = loginRes.headers.getSetCookie?.() ?? [
      loginRes.headers.get('set-cookie') ?? '',
    ];
    const cookieStr = setCookies.map(c => c.split(';')[0]).join('; ');
    expect(cookieStr).toContain('accessToken=');
    expect(cookieStr).toContain('refreshToken=');

    const refreshRes = await fetch(`${baseUrl}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieStr },
      body: JSON.stringify({}),
    });
    expect(refreshRes.status).toBe(200);

    const logoutRes = await fetch(`${baseUrl}/auth/logout`, {
      method: 'POST',
      headers: { Cookie: cookieStr },
    });
    expect(logoutRes.status).toBe(200);

    // Deactivated account with otherwise valid JWT is rejected immediately
    const deactivatedRes = await fetch(`${baseUrl}/admin/store/orders`, {
      headers: { Authorization: `Bearer ${inactiveToken}` },
    });
    expect(deactivatedRes.status).toBe(403);
  });

  it('3. Prevents Customer A from accessing Customer B orders, payment proofs, or downloads (IDOR -> 403)', async () => {
    const cookieA = `fc_guest_FC-2026-000101=${tokenOrderA}`;

    // Customer A cannot read Customer B's order
    const getB = await fetch(`${baseUrl}/public/store/orders/FC-2026-000102`, {
      headers: { Origin: VALID_ORIGIN, Cookie: cookieA },
    });
    expect(getB.status).toBe(403);

    // Customer A cannot submit payment proof for Customer B's order
    const proofB = await fetch(
      `${baseUrl}/public/store/orders/FC-2026-000102/payment-proof`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: VALID_ORIGIN,
          Cookie: cookieA,
        },
        body: JSON.stringify({ reference: 'HIJACK-REF-999' }),
      },
    );
    expect(proofB.status).toBe(403);

    // Customer A cannot list or generate downloads for Customer B's paid order
    const dlListB = await fetch(`${baseUrl}/public/store/downloads/list`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: VALID_ORIGIN,
        Cookie: cookieA,
      },
      body: JSON.stringify({ orderNumber: 'FC-2026-000102' }),
    });
    expect(dlListB.status).toBe(403);

    // Customer A's /my-orders returns ONLY Order A
    const myOrdersRes = await fetch(`${baseUrl}/public/store/orders/my-orders`, {
      headers: { Origin: VALID_ORIGIN, Cookie: cookieA },
    });
    expect(myOrdersRes.status).toBe(200);
    const myOrdersJson = await myOrdersRes.json();
    expect(myOrdersJson.data.map((o: any) => o.orderNumber)).toEqual(['FC-2026-000101']);

    // Guest with no cookie cannot access Order A
    const noCookieRes = await fetch(`${baseUrl}/public/store/orders/FC-2026-000101`, {
      headers: { Origin: VALID_ORIGIN },
    });
    expect(noCookieRes.status).toBe(403);
  });

  it('4. Blocks Customer from self-approving payment or accessing Admin payment/status routes', async () => {
    const cookieA = `fc_guest_FC-2026-000101=${tokenOrderA}`;

    const confirmAttempt = await fetch(
      `${baseUrl}/admin/store/payments/orders/${UUID_ORDER_A}/confirm`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: VALID_ORIGIN,
          Cookie: cookieA,
        },
        body: JSON.stringify({ reference: 'SELF-PAID' }),
      },
    );
    expect(confirmAttempt.status).toBe(401);

    const statusAttempt = await fetch(
      `${baseUrl}/admin/store/orders/${UUID_ORDER_A}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Origin: VALID_ORIGIN,
          Cookie: cookieA,
        },
        body: JSON.stringify({ orderStatus: 'COMPLETED' }),
      },
    );
    expect(statusAttempt.status).toBe(401);

    // Customer payment-proof only moves order to UNDER_REVIEW (never PAID)
    const proofA = await fetch(
      `${baseUrl}/public/store/orders/FC-2026-000101/payment-proof`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Origin: VALID_ORIGIN,
          Cookie: cookieA,
        },
        body: JSON.stringify({ reference: 'VODAFONE-12345' }),
      },
    );
    expect(proofA.status).toBe(200);
    const proofJson = await proofA.json();
    expect(proofJson.data.paymentStatus).toBe('UNDER_REVIEW');
    expect(proofJson.data.orderStatus).toBe('PAYMENT_UNDER_REVIEW');
  });

  it('5. Enforces strict EDITOR RBAC: blocks payments, settings, quotes, users, pricing & publishing (403)', async () => {
    const forbiddenGetRoutes = [
      '/admin/store/orders',
      '/admin/store/orders/notifications',
      '/admin/store/payments',
      '/admin/store/settings',
      '/admin/store/quotes',
      '/admin/store/customers',
      '/admin/store/analytics',
      '/admin/users',
    ];
    for (const route of forbiddenGetRoutes) {
      const res = await fetch(`${baseUrl}${route}`, {
        headers: { Authorization: `Bearer ${editorToken}` },
      });
      expect(res.status, `Expected 403 for EDITOR on ${route}`).toBe(403);
    }

    // EDITOR cannot confirm payment
    const editorConfirm = await fetch(
      `${baseUrl}/admin/store/payments/orders/${UUID_ORDER_A}/confirm`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${editorToken}`,
        },
        body: JSON.stringify({ notes: 'Editor trying to approve' }),
      },
    );
    expect(editorConfirm.status).toBe(403);

    // EDITOR cannot modify product pricing via PATCH /admin/store/products/:id
    const editorPriceHack = await fetch(
      `${baseUrl}/admin/store/products/${UUID_PROD}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${editorToken}`,
        },
        body: JSON.stringify({ originalPriceMinor: 100 }),
      },
    );
    expect(editorPriceHack.status).toBe(403);

    // EDITOR cannot publish product via PATCH /admin/store/products/:id
    const editorPublishHack = await fetch(
      `${baseUrl}/admin/store/products/${UUID_PROD}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${editorToken}`,
        },
        body: JSON.stringify({ status: 'PUBLISHED' }),
      },
    );
    expect(editorPublishHack.status).toBe(403);

    // EDITOR CAN edit allowed editorial fields
    const editorEditorialOk = await fetch(
      `${baseUrl}/admin/store/products/${UUID_PROD}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${editorToken}`,
        },
        body: JSON.stringify({ shortDescription: 'Updated editorial copy by Editor' }),
      },
    );
    expect(editorEditorialOk.status).toBe(200);
  });

  it('6. Enforces Payment Amount/Currency Integrity & Prevents Double Confirmation (400 / 409)', async () => {
    // Mismatched payment amount vs order total must fail with 400
    const mismatchRes = await fetch(
      `${baseUrl}/admin/store/payments/orders/${UUID_ORDER_MISMATCH}/confirm`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ notes: 'Should reject mismatch' }),
      },
    );
    expect(mismatchRes.status).toBe(400);

    // Valid Admin confirmation succeeds -> PAID
    const okConfirm = await fetch(
      `${baseUrl}/admin/store/payments/orders/${UUID_ORDER_A}/confirm`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ reference: 'VODAFONE-12345', notes: 'Approved' }),
      },
    );
    expect(okConfirm.status).toBe(200);

    // Duplicate confirmation returns 409 Conflict
    const dupConfirm = await fetch(
      `${baseUrl}/admin/store/payments/orders/${UUID_ORDER_A}/confirm`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ notes: 'Duplicate' }),
      },
    );
    expect(dupConfirm.status).toBe(409);
  });

  it('7. Enforces Download Limits & Expiration on PAID orders (403)', async () => {
    const cookieB = `fc_guest_FC-2026-000102=${tokenOrderB}`;

    // Order B has downloadCount (5) === downloadLimit (5) -> must reject 403
    const exhaustedRes = await fetch(`${baseUrl}/public/store/downloads/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: VALID_ORIGIN,
        Cookie: cookieB,
      },
      body: JSON.stringify({
        orderNumber: 'FC-2026-000102',
        productId: UUID_PROD,
        fileId: 'file-1',
      }),
    });
    expect(exhaustedRes.status).toBe(403);

    // Expired download entitlement -> must reject 403
    state.downloads.set('dl-b', {
      ...state.downloads.get('dl-b'),
      downloadCount: 0,
      expiresAt: new Date(Date.now() - 60_000),
    });
    const expiredRes = await fetch(`${baseUrl}/public/store/downloads/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: VALID_ORIGIN,
        Cookie: cookieB,
      },
      body: JSON.stringify({
        orderNumber: 'FC-2026-000102',
        productId: UUID_PROD,
        fileId: 'file-1',
      }),
    });
    expect(expiredRes.status).toBe(403);
  });

  it('8. Enforces CSRF Origin Protection on state-changing store endpoints (403)', async () => {
    // Cross-site evil Origin rejected
    const evilOriginRes = await fetch(`${baseUrl}/public/store/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: EVIL_ORIGIN,
      },
      body: JSON.stringify({
        customerName: 'Attacker',
        customerEmail: 'attacker@evil.example',
        customerPhone: '+201000000999',
        customerCountry: 'Egypt',
        requirements: 'CSRF test',
      }),
    });
    expect(evilOriginRes.status).toBe(403);

    // Missing Origin & Referer on state-changing POST rejected
    const noOriginRes = await fetch(`${baseUrl}/public/store/downloads/list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderNumber: 'FC-2026-000101' }),
    });
    expect(noOriginRes.status).toBe(403);
  });

  it('9. Enforces Login-Required Checkout (401 for Guest) & Safe Customer Registration (CUSTOMER role forced, 403 on Admin)', async () => {
    // Unauthenticated guest cannot checkout -> 401
    const guestCheckout = await fetch(`${baseUrl}/public/store/orders/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: VALID_ORIGIN },
      body: JSON.stringify({
        customerName: 'Guest Buyer',
        customerEmail: 'guest@example.com',
        customerPhone: '+201000000111',
        customerCountry: 'Egypt',
        items: [{ productId: UUID_PROD, quantity: 1 }],
      }),
    });
    expect(guestCheckout.status).toBe(401);

    // Public registration ignores any attempted role=ADMIN and forces CUSTOMER
    const regRes = await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'New Normal Buyer',
        email: 'normal.buyer@example.com',
        password: 'BuyerPassword!2026',
        role: 'ADMIN',
      }),
    });
    expect(regRes.status).toBe(201);
    const regJson = await regRes.json();
    expect(regJson.data.user.role).toBe(UserRole.CUSTOMER);
    const buyerToken = regJson.data.accessToken;

    // Newly registered CUSTOMER is strictly blocked (403) from Admin endpoints
    const adminAttempt = await fetch(`${baseUrl}/admin/store/orders`, {
      headers: { Authorization: `Bearer ${buyerToken}` },
    });
    expect(adminAttempt.status).toBe(403);
  });

  it('10. Blocks ADMIN and EDITOR accounts from placing customer checkout orders (403)', async () => {
    const checkoutBody = JSON.stringify({
      customerName: 'Staff Member',
      customerEmail: 'admin@khamsaprogramming.com',
      customerPhone: '+201000000112',
      customerCountry: 'Egypt',
      items: [{ productId: UUID_PROD, quantity: 1 }],
    });

    const adminCheckout = await fetch(`${baseUrl}/public/store/orders/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: VALID_ORIGIN,
        Authorization: `Bearer ${adminToken}`,
      },
      body: checkoutBody,
    });
    expect(adminCheckout.status).toBe(403);

    const editorCheckout = await fetch(`${baseUrl}/public/store/orders/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: VALID_ORIGIN,
        Authorization: `Bearer ${editorToken}`,
      },
      body: checkoutBody,
    });
    expect(editorCheckout.status).toBe(403);
  });
});
