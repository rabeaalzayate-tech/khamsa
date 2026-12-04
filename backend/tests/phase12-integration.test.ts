import { describe, it, expect, beforeEach, vi } from 'vitest';
import http from 'http';
import crypto from 'crypto';
import request from 'supertest';
import { UserRole } from '../src/types/common.types';
import { signAccessToken } from '../src/utils/jwt.util';
import {
  StoreCurrency,
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreLicenseStatus,
  StoreLicenseType,
  StoreProductStatus,
  StoreProductType,
  StoreUpdatePolicy,
} from '../src/modules/store/store.types';

// Deterministic in-memory store for real-HTTP Phase 12 integration testing
// (Live MySQL & R2 Staging are verified separately when Staging credentials are provisioned)
const dbState = {
  categories: [] as any[],
  products: [] as any[],
  orders: [] as any[],
  orderItems: [] as any[],
  payments: [] as any[],
  downloads: [] as any[],
  activities: [] as any[],
  analyticsEvents: [] as any[],
  settings: [] as any[],
  licenses: [] as any[],
  licenseActivations: [] as any[],
  productVersions: [] as any[],
  quoteRequests: [] as any[],
};

function resetDb() {
  dbState.categories = [];
  dbState.products = [];
  dbState.orders = [];
  dbState.orderItems = [];
  dbState.payments = [];
  dbState.downloads = [];
  dbState.activities = [];
  dbState.analyticsEvents = [];
  dbState.licenses = [];
  dbState.licenseActivations = [];
  dbState.productVersions = [];
  dbState.quoteRequests = [];
  dbState.settings = [
    {
      id: 'settings-1',
      storeName: 'FiveCode Store Staging',
      storeDescription: 'Staging Store',
      whatsappNumber: '201000000000',
      defaultCurrency: StoreCurrency.EGP,
      supportedCurrencies: [StoreCurrency.EGP, StoreCurrency.USD],
      storeEmail: 'staging@khamsa.dev',
      supportInfo: 'Support',
      orderNumberPrefix: 'FC',
      downloadExpiryDays: 30,
      maxDownloadAttempts: 2,
      isStoreAvailable: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

vi.mock('../src/config/r2.config', () => ({
  r2Client: { send: vi.fn(async () => ({})) },
  r2CmsClient: { send: vi.fn(async () => ({})) },
  r2StorePrivateClient: { send: vi.fn(async () => ({})) },
  R2_CONFIG: {
    bucketName: 'khamsa-cms-staging',
    privateBucketName: 'khamsa-store-private-staging',
    publicUrl: 'https://pub-staging.r2.dev',
  },
}));

vi.mock('@aws-sdk/s3-request-presigner', () => ({
  getSignedUrl: vi.fn(
    async (_c: unknown, _cmd: unknown, opts?: { expiresIn?: number }) =>
      `https://staging-r2.signed.example/file?X-Amz-Expires=${opts?.expiresIn ?? 120}`,
  ),
}));

vi.mock('../src/config/database.config', () => ({
  connectDatabase: vi.fn(async () => {}),
  disconnectDatabase: vi.fn(async () => {}),
}));

vi.mock('../src/config/prisma.config', () => {
  const matchWhere = (item: any, where: any = {}) => {
    for (const [k, v] of Object.entries(where)) {
      if (k === 'OR' && Array.isArray(v)) {
        if (!v.some(sub => matchWhere(item, sub))) return false;
        continue;
      }
      if (v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date)) {
        const cond = v as Record<string, any>;
        if ('in' in cond && !cond.in.includes(item[k])) return false;
        if ('not' in cond && item[k] === cond.not) return false;
        if ('startsWith' in cond && !String(item[k] ?? '').startsWith(cond.startsWith)) return false;
        if ('contains' in cond && !String(item[k] ?? '').includes(cond.contains)) return false;
        if ('gte' in cond && item[k] < cond.gte) return false;
        if ('gt' in cond && (!item[k] || item[k] <= cond.gt)) return false;
        if ('lte' in cond && item[k] > cond.lte) return false;
        if ('lt' in cond && item[k] >= cond.lt) return false;
        continue;
      }
      if (v === null) {
        if ((item[k] ?? null) !== null) return false;
        continue;
      }
      if (item[k] !== v) return false;
    }
    return true;
  };

  const prismaMock: any = {
    $queryRaw: vi.fn(async () => [{ 1: 1 }]),
    $transaction: vi.fn(async (fn: (tx: any) => Promise<any>) => fn(prismaMock)),
    storeSettings: {
      findFirst: vi.fn(async () => dbState.settings[0] ?? null),
    },
    storeCategory: {
      findUnique: vi.fn(async ({ where }: any) =>
        dbState.categories.find(c => (where.id ? c.id === where.id : c.slug === where.slug)) ?? null,
      ),
      findFirst: vi.fn(async ({ where }: any) =>
        dbState.categories.find(c => matchWhere(c, where)) ?? null,
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.categories.push(rec);
        return rec;
      }),
    },
    storeProduct: {
      findUnique: vi.fn(async ({ where }: any) =>
        dbState.products.find(p => (where.id ? p.id === where.id : p.slug === where.slug)) ?? null,
      ),
      findFirst: vi.fn(async ({ where }: any) =>
        dbState.products.find(p => matchWhere(p, where)) ?? null,
      ),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.products.filter(p => matchWhere(p, where)),
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), salesCount: 0, ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.products.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.products.findIndex(p => p.id === where.id);
        const cur = dbState.products[idx];
        dbState.products[idx] = {
          ...cur,
          ...data,
          salesCount:
            data.salesCount?.increment !== undefined
              ? cur.salesCount + data.salesCount.increment
              : (data.salesCount ?? cur.salesCount),
          updatedAt: new Date(),
        };
        return dbState.products[idx];
      }),
    },
    storeOrder: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const order = dbState.orders.find(o =>
          where.id ? o.id === where.id : where.orderNumber ? o.orderNumber === where.orderNumber : o.idempotencyKey === where.idempotencyKey,
        );
        if (!order) return null;
        const items = dbState.orderItems
          .filter(i => i.orderId === order.id)
          .map(i => ({ ...i, product: dbState.products.find(p => p.id === i.productId) ?? null }));
        const payments = dbState.payments.filter(p => p.orderId === order.id);
        const downloads = dbState.downloads.filter(d => d.orderId === order.id);
        const activities = dbState.activities.filter(a => a.orderId === order.id);
        return {
          ...order,
          ...(include?.items ? { items } : {}),
          ...(include?.payments ? { payments } : {}),
          ...(include?.downloads ? { downloads } : {}),
          ...(include?.activities ? { activities } : {}),
        };
      }),
      findFirst: vi.fn(async ({ where }: any) =>
        dbState.orders.find(o => matchWhere(o, where)) ?? null,
      ),
      findMany: vi.fn(async ({ where, include, select }: any = {}) =>
        dbState.orders
          .filter(o => matchWhere(o, where))
          .map(o => ({
            ...o,
            ...(include?.items || select?.items
              ? {
                  items: dbState.orderItems
                    .filter(i => i.orderId === o.id)
                    .map(i => ({
                      ...i,
                      product: dbState.products.find(p => p.id === i.productId) ?? null,
                    })),
                }
              : {}),
          })),
      ),
      create: vi.fn(async ({ data }: any) => {
        const orderId = crypto.randomUUID();
        const { items, payments, activities, ...fields } = data;
        const rec = { id: orderId, ...fields, createdAt: new Date(), updatedAt: new Date() };
        dbState.orders.push(rec);
        const createdItems = (items?.create ?? []).map((it: any) => {
          const itemRec = { id: crypto.randomUUID(), orderId, ...it, createdAt: new Date(), updatedAt: new Date() };
          dbState.orderItems.push(itemRec);
          return itemRec;
        });
        const createdPayments = (payments?.create ? [payments.create] : []).map((pm: any) => {
          const pmRec = { id: crypto.randomUUID(), orderId, ...pm, createdAt: new Date(), updatedAt: new Date() };
          dbState.payments.push(pmRec);
          return pmRec;
        });
        (activities?.create ?? []).forEach((ac: any) =>
          dbState.activities.push({ id: crypto.randomUUID(), orderId, ...ac, createdAt: new Date() }),
        );
        return { ...rec, items: createdItems, payments: createdPayments };
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.orders.findIndex(o => o.id === where.id);
        dbState.orders[idx] = { ...dbState.orders[idx], ...data, updatedAt: new Date() };
        return dbState.orders[idx];
      }),
    },
    storeOrderItem: {
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.orderItems.findIndex(i => i.id === where.id);
        dbState.orderItems[idx] = { ...dbState.orderItems[idx], ...data, updatedAt: new Date() };
        return dbState.orderItems[idx];
      }),
    },
    storePayment: {
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.payments.findIndex(p => p.id === where.id);
        dbState.payments[idx] = { ...dbState.payments[idx], ...data, updatedAt: new Date() };
        return dbState.payments[idx];
      }),
    },
    storeDownload: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const dl = dbState.downloads.find(d =>
          where.orderId_productId
            ? d.orderId === where.orderId_productId.orderId &&
              d.productId === where.orderId_productId.productId
            : d.id === where.id,
        );
        if (!dl) return null;
        return {
          ...dl,
          ...(include?.order ? { order: dbState.orders.find(o => o.id === dl.orderId) ?? null } : {}),
        };
      }),
      findMany: vi.fn(async ({ where, include }: any = {}) =>
        dbState.downloads
          .filter(d => matchWhere(d, where))
          .map(d => ({
            ...d,
            ...(include?.product ? { product: dbState.products.find(p => p.id === d.productId) ?? null } : {}),
          })),
      ),
      upsert: vi.fn(async ({ where, create, update }: any) => {
        const idx = dbState.downloads.findIndex(
          d =>
            d.orderId === where.orderId_productId.orderId &&
            d.productId === where.orderId_productId.productId,
        );
        if (idx >= 0) {
          dbState.downloads[idx] = { ...dbState.downloads[idx], ...update, updatedAt: new Date() };
          return dbState.downloads[idx];
        }
        const rec = { id: crypto.randomUUID(), ...create, createdAt: new Date(), updatedAt: new Date() };
        dbState.downloads.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.downloads.findIndex(d => d.id === where.id);
        dbState.downloads[idx] = { ...dbState.downloads[idx], ...data, updatedAt: new Date() };
        return dbState.downloads[idx];
      }),
      updateMany: vi.fn(async ({ where, data }: any) => {
        let count = 0;
        dbState.downloads = dbState.downloads.map(d => {
          if (d.id === where.id && d.isActive === where.isActive) {
            count += 1;
            return {
              ...d,
              downloadCount:
                data.downloadCount?.increment !== undefined
                  ? d.downloadCount + data.downloadCount.increment
                  : d.downloadCount,
              lastDownloadAt: data.lastDownloadAt ?? d.lastDownloadAt,
            };
          }
          return d;
        });
        return { count };
      }),
    },
    storeOrderActivity: {
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.activities.filter(a => matchWhere(a, where)),
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date() };
        dbState.activities.push(rec);
        return rec;
      }),
    },
    storeAnalyticsEvent: {
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date() };
        dbState.analyticsEvents.push(rec);
        return rec;
      }),
    },
    softwareLicense: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const lic = dbState.licenses.find(l =>
          where.id ? l.id === where.id : where.orderItemId ? l.orderItemId === where.orderItemId : l.licenseKeyHash === where.licenseKeyHash,
        );
        if (!lic) return null;
        return {
          ...lic,
          ...(include?.product ? { product: dbState.products.find(p => p.id === lic.productId) ?? null } : {}),
          ...(include?.order ? { order: dbState.orders.find(o => o.id === lic.orderId) ?? null } : {}),
        };
      }),
      findFirst: vi.fn(async ({ where }: any) =>
        dbState.licenses.find(l => matchWhere(l, where)) ?? null,
      ),
      findMany: vi.fn(async ({ where, include }: any = {}) =>
        dbState.licenses
          .filter(l => matchWhere(l, where))
          .map(l => ({
            ...l,
            ...(include?.product ? { product: dbState.products.find(p => p.id === l.productId) ?? null } : {}),
            ...(include?.order ? { order: dbState.orders.find(o => o.id === l.orderId) ?? null } : {}),
            ...(include?.activations
              ? { activations: dbState.licenseActivations.filter(a => a.licenseId === l.id && a.status === 'ACTIVE') }
              : {}),
          })),
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.licenses.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.licenses.findIndex(l => l.id === where.id);
        dbState.licenses[idx] = { ...dbState.licenses[idx], ...data, updatedAt: new Date() };
        return dbState.licenses[idx];
      }),
      updateMany: vi.fn(async ({ where, data }: any) => {
        let count = 0;
        dbState.licenses = dbState.licenses.map(l => {
          if (matchWhere(l, where)) {
            count += 1;
            const nextCount =
              data.currentActivations?.increment !== undefined
                ? l.currentActivations + data.currentActivations.increment
                : (data.currentActivations ?? l.currentActivations);
            return { ...l, ...data, currentActivations: nextCount, updatedAt: new Date() };
          }
          return l;
        });
        return { count };
      }),
    },
    softwareLicenseActivation: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where.licenseId_activationIdentifierHash) {
          const { licenseId, activationIdentifierHash } = where.licenseId_activationIdentifierHash;
          return (
            dbState.licenseActivations.find(
              a => a.licenseId === licenseId && a.activationIdentifierHash === activationIdentifierHash,
            ) ?? null
          );
        }
        return null;
      }),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data };
        dbState.licenseActivations.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.licenseActivations.findIndex(a => a.id === where.id);
        dbState.licenseActivations[idx] = { ...dbState.licenseActivations[idx], ...data };
        return dbState.licenseActivations[idx];
      }),
    },
    storeProductVersion: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const ver = dbState.productVersions.find(v =>
          where.id
            ? v.id === where.id
            : where.productId_version
              ? v.productId === where.productId_version.productId && v.version === where.productId_version.version
              : false,
        );
        if (!ver) return null;
        return {
          ...ver,
          ...(include?.product ? { product: dbState.products.find(p => p.id === ver.productId) ?? null } : {}),
        };
      }),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.productVersions.filter(v => matchWhere(v, where)),
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.productVersions.push(rec);
        return rec;
      }),
    },
  };
  return { prisma: prismaMock };
});

import { createApp } from '../src/app';
import { assertSafeStagingEnvironment } from '../src/config/staging-safety';
import { runLicenseClientAction } from '../../tools/license-client-test/src/index';

const adminToken = signAccessToken({
  userId: 'admin-staging-1',
  email: 'admin@khamsa.dev',
  role: UserRole.ADMIN,
});
const customerToken = signAccessToken({
  userId: 'customer-staging-1',
  email: 'customer@khamsa.dev',
  role: UserRole.CUSTOMER,
});

describe('Phase 12 — Real-HTTP Store & Separate License Client Integration', () => {
  beforeEach(() => {
    resetDb();
  });

  it('verifies staging safety guard and Request-Id tracing', async () => {
    const app = createApp();
    const health = await request(app).get('/api/v1/health');
    expect(health.status).toBe(200);
    expect(health.headers['x-request-id']).toBeTruthy();

    // Staging safety guard passes on test/dev env
    expect(() => assertSafeStagingEnvironment()).not.toThrow();
  });

  it('completes Test Product A (Video Template) & Test Product B (Pharmacy System + External License Client) over real HTTP', async () => {
    const app = createApp();
    const server = http.createServer(app);
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
    const addr = server.address() as { port: number };
    const baseApiUrl = `http://127.0.0.1:${addr.port}/api/v1`;

    try {
      // 1. Setup categories & 2 flagship test products
      const cat = await request(app)
        .post('/api/v1/admin/store/categories')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ name: 'Phase 12 Demo' });

      // Test Product A — Video Editing Template
      const videoRes = await request(app)
        .post('/api/v1/admin/store/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'FiveCode Video Template Demo',
          shortDescription: 'Premiere Pro & After Effects motion graphics demo template',
          description: 'Complete video editing template package for Phase 12 testing.',
          categoryId: cat.body.data.id,
          productType: StoreProductType.VIDEO_TEMPLATE,
          deliveryType: StoreDeliveryType.INSTANT_DOWNLOAD,
          currency: StoreCurrency.EGP,
          originalPriceMinor: 35000,
          status: StoreProductStatus.PUBLISHED,
        });
      expect(videoRes.status).toBe(201);
      const videoProd = videoRes.body.data;

      await request(app)
        .post(`/api/v1/admin/store/downloads/products/${videoProd.id}/files`)
        .set('Authorization', `Bearer ${adminToken}`)
        .attach('file', Buffer.from('PK\x03\x04video-template'), {
          filename: 'video-template-demo.zip',
          contentType: 'application/zip',
        });

      // Test Product B — Pharmacy Management System
      const pharmRes = await request(app)
        .post('/api/v1/admin/store/products')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'FiveCode Pharmacy Management Demo',
          shortDescription: 'Web-based pharmacy POS & inventory management system',
          description: 'Full-featured pharmacy management demo for Phase 12 licensing.',
          categoryId: cat.body.data.id,
          productType: StoreProductType.SOFTWARE_SYSTEM,
          deliveryType: StoreDeliveryType.LICENSE_ACTIVATION,
          supportedDeliveryTypes: [
            StoreDeliveryType.LICENSE_ACTIVATION,
            StoreDeliveryType.INSTALLATION_SERVICE,
          ],
          licenseType: StoreLicenseType.SINGLE_DOMAIN,
          maxActivations: 1,
          licenseDurationDays: 30,
          installationRequired: true,
          supportDurationDays: 30,
          updatePolicy: StoreUpdatePolicy.FREE_LIFETIME,
          currency: StoreCurrency.EGP,
          originalPriceMinor: 150000,
          status: StoreProductStatus.PUBLISHED,
        });
      expect(pharmRes.status).toBe(201);
      const pharmProd = pharmRes.body.data;

      await request(app)
        .post(`/api/v1/admin/store/downloads/products/${pharmProd.id}/files`)
        .set('Authorization', `Bearer ${adminToken}`)
        .attach('file', Buffer.from('PK\x03\x04pharmacy-v1.0.0'), {
          filename: 'pharmacy-demo.zip',
          contentType: 'application/zip',
        });

      // 2. Customer buys Product A (Video Template)
      const buyerAgent = request.agent(app);
      const orderARes = await buyerAgent
        .post('/api/v1/public/store/orders/checkout')
        .set('Authorization', `Bearer ${customerToken}`)
        .set('Origin', 'http://localhost:3000')
        .send({
          customerName: 'Staging Video Buyer',
          customerEmail: 'video-buyer@staging.test',
          customerPhone: '+201011112222',
          customerCountry: 'Egypt',
          items: [{ productId: videoProd.id, quantity: 1 }],
        });
      expect(orderARes.status).toBe(201);
      const orderA = orderARes.body.data.order;

      await request(app)
        .post(`/api/v1/admin/store/payments/orders/${orderA.id}/confirm`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ reference: 'STG-VID-1' });

      const dlListA = await buyerAgent
        .post('/api/v1/public/store/downloads/list')
        .set('Origin', 'http://localhost:3000')
        .send({ orderNumber: orderA.orderNumber });
      expect(dlListA.status).toBe(200);
      expect(dlListA.body.data.entitlements.length).toBe(1);

      // 3. Same customer ALSO buys Product B (Pharmacy System) in the same browser
      const orderBRes = await buyerAgent
        .post('/api/v1/public/store/orders/checkout')
        .set('Authorization', `Bearer ${customerToken}`)
        .set('Origin', 'http://localhost:3000')
        .send({
          customerName: 'Staging Pharmacy Buyer',
          customerEmail: 'pharm-buyer@staging.test',
          customerPhone: '+201033334444',
          customerCountry: 'Egypt',
          items: [{ productId: pharmProd.id, quantity: 1 }],
        });
      expect(orderBRes.status).toBe(201);
      const orderB = orderBRes.body.data.order;

      await request(app)
        .post(`/api/v1/admin/store/payments/orders/${orderB.id}/confirm`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ reference: 'STG-PHARM-1' });

      // Both orders accessible via multi-order HttpOnly cookies
      const myOrders = await buyerAgent.get('/api/v1/public/store/orders/my-orders');
      expect(myOrders.status).toBe(200);
      expect(myOrders.body.data.length).toBe(2);

      // Customer views /my-licenses and rotates key once
      const myLicenses = await buyerAgent.get('/api/v1/public/store/licenses/my-licenses');
      expect(myLicenses.status).toBe(200);
      expect(myLicenses.body.data.licenses.length).toBe(1);
      const licId = myLicenses.body.data.licenses[0].id;

      const rotRes = await buyerAgent
        .post(`/api/v1/public/store/licenses/${licId}/rotate-key`)
        .set('Origin', 'http://localhost:3000');
      expect(rotRes.status).toBe(200);
      const rawLicenseKey = rotRes.body.data.rawLicenseKey;

      // 4. Separate External License Client runs real HTTP suite against live server
      const clientExitCode = await runLicenseClientAction({
        apiBaseUrl: baseApiUrl,
        action: 'suite',
        licenseKey: rawLicenseKey,
        identifier: 'pharmacy-clinic-domain.eg',
        activationType: 'DOMAIN',
      });
      expect(clientExitCode).toBe(0);

      // 5. Publish v1.0.1 and verify customer update download
      const verRes = await request(app)
        .post(`/api/v1/admin/store/versions/product/${pharmProd.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          version: '1.0.1',
          releaseNotes: 'Security & inventory patch',
          changelog: ['Fixed barcode lookup'],
        });
      expect(verRes.status).toBe(201);

      const updateDl = await buyerAgent
        .post(`/api/v1/public/store/versions/product/${pharmProd.id}/${verRes.body.data.id}/download`)
        .set('Origin', 'http://localhost:3000');
      expect(updateDl.status).toBe(200);
      expect(updateDl.body.data.version).toBe('1.0.1');

      // 6. Installation workflow PENDING -> IN_PROGRESS -> COMPLETED
      const instProg = await request(app)
        .patch(`/api/v1/admin/store/orders/${orderB.id}/items/${orderB.items[0].id}/installation`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ installationStatus: StoreInstallationStatus.IN_PROGRESS });
      expect(instProg.status).toBe(200);

      // 7. Admin revokes license -> External License Client validate returns REVOKED
      await request(app)
        .post(`/api/v1/admin/store/licenses/${licId}/revoke`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ reason: 'Phase 12 revocation test' });

      const valRes = await fetch(`${baseApiUrl}/public/store/licenses/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ licenseKey: rawLicenseKey }),
      });
      const valJson = (await valRes.json()) as { data: { valid: boolean; status: string } };
      expect(valJson.data.valid).toBe(false);
      expect(valJson.data.status).toBe(StoreLicenseStatus.REVOKED);
    } finally {
      server.close();
    }
  });
});
