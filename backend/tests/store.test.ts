import { describe, it, expect, beforeEach, vi } from 'vitest';
import request from 'supertest';
import crypto from 'crypto';
import { UserRole } from '../src/types/common.types';
import { signAccessToken } from '../src/utils/jwt.util';
import {
  StoreCurrency,
  StoreDeliveryType,
  StoreInstallationStatus,
  StoreLicenseStatus,
  StoreLicenseType,
  StoreOrderStatus,
  StorePaymentMethod,
  StorePaymentStatus,
  StoreProductStatus,
  StoreProductType,
  StoreQuoteStatus,
  StoreUpdatePolicy,
} from '../src/modules/store/store.types';

// In-memory store state for deterministic Prisma + R2 mocking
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

function resetDbState() {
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
      storeName: 'FiveCode Store',
      storeDescription: 'Test store',
      whatsappNumber: '201000000000',
      defaultCurrency: StoreCurrency.EGP,
      supportedCurrencies: [StoreCurrency.EGP, StoreCurrency.USD],
      storeEmail: 'store@khamsa.dev',
      supportInfo: null,
      orderNumberPrefix: 'FC',
      downloadExpiryDays: 30,
      maxDownloadAttempts: 2,
      isStoreAvailable: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];
}

// Mock R2 S3 client & presigner
const r2SendMock = vi.fn(async () => ({}));
const getSignedUrlMock = vi.fn(
  async (_client: unknown, _cmd: unknown, opts?: { expiresIn?: number }) =>
    `https://private-r2.signed.example/file?X-Amz-Expires=${opts?.expiresIn ?? 120}`,
);

vi.mock('../src/config/r2.config', () => ({
  r2Client: { send: (...args: any[]) => r2SendMock(...args) },
  r2CmsClient: { send: (...args: any[]) => r2SendMock(...args) },
  r2StorePrivateClient: { send: (...args: any[]) => r2SendMock(...args) },
  R2_CONFIG: {
    bucketName: 'khamsa-cms-public',
    privateBucketName: 'khamsa-store-private',
    publicUrl: 'https://pub-example.r2.dev',
  },
}));

vi.mock('@aws-sdk/s3-request-presigner', () => ({
  getSignedUrl: (...args: any[]) => getSignedUrlMock(...args),
}));

vi.mock('../src/config/database.config', () => ({
  connectDatabase: vi.fn(async () => {}),
  disconnectDatabase: vi.fn(async () => {}),
}));

// Mock Prisma Client for Store models
vi.mock('../src/config/prisma.config', () => {
  const matchWhere = (item: any, where: any = {}) => {
    for (const [k, v] of Object.entries(where)) {
      if (k === 'OR' && Array.isArray(v)) {
        const ok = v.some(sub => matchWhere(item, sub));
        if (!ok) return false;
        continue;
      }
      if (v && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date)) {
        const cond = v as Record<string, any>;
        if ('in' in cond && !cond.in.includes(item[k])) return false;
        if ('not' in cond && item[k] === cond.not) return false;
        if ('startsWith' in cond && !String(item[k] ?? '').startsWith(cond.startsWith))
          return false;
        if ('contains' in cond && !String(item[k] ?? '').includes(cond.contains))
          return false;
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
    $connect: vi.fn(async () => {}),
    $disconnect: vi.fn(async () => {}),
    $transaction: vi.fn(async (fn: (tx: any) => Promise<any>) => fn(prismaMock)),
    storeSettings: {
      findFirst: vi.fn(async () => dbState.settings[0] ?? null),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.settings.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.settings.findIndex(s => s.id === where.id);
        dbState.settings[idx] = { ...dbState.settings[idx], ...data, updatedAt: new Date() };
        return dbState.settings[idx];
      }),
    },
    storeCategory: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const cat = dbState.categories.find(c =>
          where.id ? c.id === where.id : c.slug === where.slug,
        );
        if (!cat) return null;
        if (include?._count) {
          return {
            ...cat,
            _count: {
              products: dbState.products.filter(p => p.categoryId === cat.id).length,
              children: dbState.categories.filter(c => c.parentId === cat.id).length,
            },
          };
        }
        return cat;
      }),
      findFirst: vi.fn(async ({ where }: any) =>
        dbState.categories.find(c => matchWhere(c, where)) ?? null,
      ),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.categories
          .filter(c => matchWhere(c, where))
          .map(c => ({
            ...c,
            _count: { products: dbState.products.filter(p => p.categoryId === c.id).length },
          })),
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = {
          id: crypto.randomUUID(),
          ...data,
          createdAt: new Date(),
          updatedAt: new Date(),
          _count: { products: 0 },
        };
        dbState.categories.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.categories.findIndex(c => c.id === where.id);
        dbState.categories[idx] = { ...dbState.categories[idx], ...data, updatedAt: new Date() };
        return dbState.categories[idx];
      }),
      delete: vi.fn(async ({ where }: any) => {
        dbState.categories = dbState.categories.filter(c => c.id !== where.id);
        return { id: where.id };
      }),
    },
    storeProduct: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const prod = dbState.products.find(p =>
          where.id ? p.id === where.id : p.slug === where.slug,
        );
        if (!prod) return null;
        const category = dbState.categories.find(c => c.id === prod.categoryId) ?? null;
        return {
          ...prod,
          ...(include?.category ? { category } : {}),
          ...(include?._count
            ? {
                _count: {
                  orderItems: dbState.orderItems.filter(i => i.productId === prod.id).length,
                },
              }
            : {}),
        };
      }),
      findFirst: vi.fn(async ({ where }: any) =>
        dbState.products.find(p => matchWhere(p, where)) ?? null,
      ),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.products
          .filter(p => matchWhere(p, where))
          .map(p => ({
            ...p,
            category: dbState.categories.find(c => c.id === p.categoryId) ?? null,
          })),
      ),
      count: vi.fn(async ({ where }: any = {}) =>
        dbState.products.filter(p => matchWhere(p, where)).length,
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = {
          id: crypto.randomUUID(),
          salesCount: 0,
          ...data,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        dbState.products.push(rec);
        return {
          ...rec,
          category: dbState.categories.find(c => c.id === rec.categoryId) ?? null,
        };
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.products.findIndex(p => p.id === where.id);
        const current = dbState.products[idx];
        const nextSalesCount =
          data.salesCount?.increment !== undefined
            ? current.salesCount + data.salesCount.increment
            : (data.salesCount ?? current.salesCount);
        dbState.products[idx] = {
          ...current,
          ...data,
          salesCount: nextSalesCount,
          updatedAt: new Date(),
        };
        return {
          ...dbState.products[idx],
          category: dbState.categories.find(c => c.id === dbState.products[idx].categoryId) ?? null,
        };
      }),
      delete: vi.fn(async ({ where }: any) => {
        dbState.products = dbState.products.filter(p => p.id !== where.id);
        return { id: where.id };
      }),
      updateMany: vi.fn(async ({ where, data }: any) => {
        let count = 0;
        dbState.products = dbState.products.map(p => {
          if (where.id?.in?.includes(p.id)) {
            count += 1;
            return { ...p, ...data, updatedAt: new Date() };
          }
          return p;
        });
        return { count };
      }),
    },
    storeOrder: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const order = dbState.orders.find(o =>
          where.id
            ? o.id === where.id
            : where.orderNumber
              ? o.orderNumber === where.orderNumber
              : o.idempotencyKey === where.idempotencyKey,
        );
        if (!order) return null;
        const items = dbState.orderItems
          .filter(i => i.orderId === order.id)
          .map(i => ({
            ...i,
            product: dbState.products.find(p => p.id === i.productId) ?? null,
          }));
        const payments = dbState.payments.filter(p => p.orderId === order.id);
        const downloads = dbState.downloads
          .filter(d => d.orderId === order.id)
          .map(d => ({
            ...d,
            product: dbState.products.find(p => p.id === d.productId) ?? null,
          }));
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
      count: vi.fn(async ({ where }: any = {}) =>
        dbState.orders.filter(o => matchWhere(o, where)).length,
      ),
      create: vi.fn(async ({ data }: any) => {
        const orderId = crypto.randomUUID();
        const { items, payments, activities, ...orderFields } = data;
        const rec = {
          id: orderId,
          ...orderFields,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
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

        (activities?.create ?? []).forEach((ac: any) => {
          dbState.activities.push({ id: crypto.randomUUID(), orderId, ...ac, createdAt: new Date() });
        });

        return { ...rec, items: createdItems, payments: createdPayments };
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.orders.findIndex(o => o.id === where.id);
        dbState.orders[idx] = { ...dbState.orders[idx], ...data, updatedAt: new Date() };
        return dbState.orders[idx];
      }),
      updateMany: vi.fn(async ({ where, data }: any) => {
        let count = 0;
        dbState.orders = dbState.orders.map(o => {
          if (matchWhere(o, where)) {
            count += 1;
            return { ...o, ...data, updatedAt: new Date() };
          }
          return o;
        });
        return { count };
      }),
    },
    storeOrderItem: {
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.orderItems.findIndex(i => i.id === where.id);
        dbState.orderItems[idx] = { ...dbState.orderItems[idx], ...data, updatedAt: new Date() };
        return dbState.orderItems[idx];
      }),
    },
    softwareLicense: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const lic = dbState.licenses.find(l =>
          where.id
            ? l.id === where.id
            : where.orderItemId
              ? l.orderItemId === where.orderItemId
              : l.licenseKeyHash === where.licenseKeyHash,
        );
        if (!lic) return null;
        return {
          ...lic,
          ...(include?.product
            ? { product: dbState.products.find(p => p.id === lic.productId) ?? null }
            : {}),
          ...(include?.order
            ? { order: dbState.orders.find(o => o.id === lic.orderId) ?? null }
            : {}),
          ...(include?.activations
            ? {
                activations: dbState.licenseActivations.filter(a => a.licenseId === lic.id),
              }
            : {}),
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
            ...(include?.product
              ? { product: dbState.products.find(p => p.id === l.productId) ?? null }
              : {}),
            ...(include?.order
              ? { order: dbState.orders.find(o => o.id === l.orderId) ?? null }
              : {}),
            ...(include?.activations
              ? {
                  activations: dbState.licenseActivations.filter(
                    a => a.licenseId === l.id && a.status === 'ACTIVE',
                  ),
                }
              : {}),
          })),
      ),
      count: vi.fn(async ({ where }: any = {}) =>
        dbState.licenses.filter(l => matchWhere(l, where)).length,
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
          const { licenseId, activationIdentifierHash } =
            where.licenseId_activationIdentifierHash;
          return (
            dbState.licenseActivations.find(
              a =>
                a.licenseId === licenseId &&
                a.activationIdentifierHash === activationIdentifierHash,
            ) ?? null
          );
        }
        return dbState.licenseActivations.find(a => a.id === where.id) ?? null;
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
      updateMany: vi.fn(async ({ where, data }: any) => {
        let count = 0;
        dbState.licenseActivations = dbState.licenseActivations.map(a => {
          if (matchWhere(a, where)) {
            count += 1;
            return { ...a, ...data };
          }
          return a;
        });
        return { count };
      }),
    },
    storeProductVersion: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const ver = dbState.productVersions.find(v =>
          where.id
            ? v.id === where.id
            : where.productId_version
              ? v.productId === where.productId_version.productId &&
                v.version === where.productId_version.version
              : false,
        );
        if (!ver) return null;
        return {
          ...ver,
          ...(include?.product
            ? { product: dbState.products.find(p => p.id === ver.productId) ?? null }
            : {}),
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
    storeQuoteRequest: {
      findUnique: vi.fn(async ({ where }: any) =>
        dbState.quoteRequests.find(q => q.id === where.id) ?? null,
      ),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.quoteRequests.filter(q => matchWhere(q, where)),
      ),
      count: vi.fn(async ({ where }: any = {}) =>
        dbState.quoteRequests.filter(q => matchWhere(q, where)).length,
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.quoteRequests.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.quoteRequests.findIndex(q => q.id === where.id);
        dbState.quoteRequests[idx] = { ...dbState.quoteRequests[idx], ...data, updatedAt: new Date() };
        return dbState.quoteRequests[idx];
      }),
    },
    storePayment: {
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.payments.filter(p => matchWhere(p, where)),
      ),
      count: vi.fn(async ({ where }: any = {}) =>
        dbState.payments.filter(p => matchWhere(p, where)).length,
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date(), updatedAt: new Date() };
        dbState.payments.push(rec);
        return rec;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const idx = dbState.payments.findIndex(p => p.id === where.id);
        dbState.payments[idx] = { ...dbState.payments[idx], ...data, updatedAt: new Date() };
        return dbState.payments[idx];
      }),
    },
    storeDownload: {
      findUnique: vi.fn(async ({ where }: any) => {
        const d = dbState.downloads.find(x => x.id === where.id);
        if (!d) return null;
        return {
          ...d,
          order: dbState.orders.find(o => o.id === d.orderId) ?? null,
          product: dbState.products.find(p => p.id === d.productId) ?? null,
        };
      }),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.downloads
          .filter(d => matchWhere(d, where))
          .map(d => ({
            ...d,
            order: dbState.orders.find(o => o.id === d.orderId) ?? null,
            product: dbState.products.find(p => p.id === d.productId) ?? null,
          })),
      ),
      upsert: vi.fn(async ({ where, update, create }: any) => {
        const key = where.orderId_productId;
        const idx = dbState.downloads.findIndex(
          d => d.orderId === key.orderId && d.productId === key.productId,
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
        const cur = dbState.downloads[idx];
        const nextCount =
          data.downloadCount?.increment !== undefined
            ? cur.downloadCount + data.downloadCount.increment
            : (data.downloadCount ?? cur.downloadCount);
        dbState.downloads[idx] = {
          ...cur,
          ...data,
          downloadCount: nextCount,
          updatedAt: new Date(),
        };
        return dbState.downloads[idx];
      }),
      updateMany: vi.fn(async ({ where, data }: any) => {
        let count = 0;
        dbState.downloads = dbState.downloads.map(cur => {
          if (cur.id !== where.id) return cur;
          if (where.isActive !== undefined && cur.isActive !== where.isActive) return cur;
          if (where.downloadCount?.lt !== undefined && cur.downloadCount >= where.downloadCount.lt) {
            return cur;
          }
          count += 1;
          const nextCount =
            data.downloadCount?.increment !== undefined
              ? cur.downloadCount + data.downloadCount.increment
              : cur.downloadCount;
          return {
            ...cur,
            ...data,
            downloadCount: nextCount,
            updatedAt: new Date(),
          };
        });
        return { count };
      }),
    },
    storeOrderActivity: {
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date() };
        dbState.activities.push(rec);
        return rec;
      }),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.activities.filter(a => matchWhere(a, where)),
      ),
    },
    storeAnalyticsEvent: {
      findFirst: vi.fn(async ({ where }: any = {}) =>
        dbState.analyticsEvents.find(ev => matchWhere(ev, where)) ?? null,
      ),
      findMany: vi.fn(async ({ where }: any = {}) =>
        dbState.analyticsEvents.filter(ev => matchWhere(ev, where)),
      ),
      create: vi.fn(async ({ data }: any) => {
        const rec = { id: crypto.randomUUID(), ...data, createdAt: new Date() };
        dbState.analyticsEvents.push(rec);
        return rec;
      }),
    },
  };

  return { prisma: prismaMock };
});

import { createApp } from '../src/app';

const app = createApp();
const adminToken = signAccessToken({
  userId: 'admin-user-1',
  email: 'admin@khamsa.dev',
  role: UserRole.ADMIN,
});
const editorToken = signAccessToken({
  userId: 'editor-user-1',
  email: 'editor@khamsa.dev',
  role: UserRole.EDITOR,
});
const customerToken = signAccessToken({
  userId: 'customer-user-1',
  email: 'customer@khamsa.dev',
  role: UserRole.CUSTOMER,
});

describe('FiveCode Store — Phase 2 Backend Core & Security', () => {
  beforeEach(() => {
    resetDbState();
    vi.clearAllMocks();
  });

  it('creates categories, prevents deletion with products, and manages product publishing', async () => {
    // 1. Admin creates category
    const catRes = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Full Stack Projects', sortOrder: 1 });
    expect(catRes.status).toBe(201);
    const categoryId = catRes.body.data.id;

    // 2. Editor CAN create a draft product, CANNOT delete or access orders/analytics
    const editorCreateRes = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${editorToken}`)
      .send({
        name: 'Editor Draft Product',
        shortDescription: 'Draft created by editor role',
        description: 'Detailed description for editor-created draft product.',
        categoryId,
        currency: StoreCurrency.EGP,
        originalPriceMinor: 25000,
      });
    expect(editorCreateRes.status).toBe(201);

    const editorDelRes = await request(app)
      .delete(`/api/v1/admin/store/products/${editorCreateRes.body.data.id}`)
      .set('Authorization', `Bearer ${editorToken}`);
    expect(editorDelRes.status).toBe(403);

    const editorAnalyticsRes = await request(app)
      .get('/api/v1/admin/store/analytics')
      .set('Authorization', `Bearer ${editorToken}`);
    expect(editorAnalyticsRes.status).toBe(403);

    // 3. Admin creates draft product
    const prodRes = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Khamsa SaaS Starter',
        shortDescription: 'Production SaaS boilerplate with Next.js and Express',
        description: 'Complete production-ready full-stack starter kit with auth and billing.',
        categoryId,
        productType: StoreProductType.FULL_STACK,
        technologies: ['Next.js', 'Express', 'MySQL'],
        currency: StoreCurrency.EGP,
        originalPriceMinor: 100000, // 1000.00 EGP
        salePriceMinor: 75000, // 750.00 EGP
      });
    expect(prodRes.status).toBe(201);
    expect(prodRes.body.data.discountPercent).toBe(25);
    const productId = prodRes.body.data.id;
    const productSlug = prodRes.body.data.slug;

    // 4. Category deletion is blocked while product exists
    const delCatRes = await request(app)
      .delete(`/api/v1/admin/store/categories/${categoryId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(delCatRes.status).toBe(409);

    // 5. Draft product is hidden from public catalog
    const hiddenRes = await request(app).get(`/api/v1/public/store/products/${productSlug}`);
    expect(hiddenRes.status).toBe(404);

    // 6. Admin publishes product -> visible publicly without exposing digitalFiles
    const pubRes = await request(app)
      .patch(`/api/v1/admin/store/products/${productId}/publish`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(pubRes.status).toBe(200);
    expect(pubRes.body.data.status).toBe(StoreProductStatus.PUBLISHED);

    const publicProd = await request(app).get(`/api/v1/public/store/products/${productSlug}`);
    expect(publicProd.status).toBe(200);
    expect(publicProd.body.data.digitalFiles).toBeUndefined();
    expect(publicProd.body.data.digitalFilesCount).toBe(0);
  });

  it('rejects price manipulation, currency mixing, and duplicate idempotency keys on checkout', async () => {
    const cat = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Scripts' });
    const categoryId = cat.body.data.id;

    const pEgp = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'EGP Automation Script',
        shortDescription: 'Automation script in EGP currency',
        description: 'Detailed automation script documentation and source code.',
        categoryId,
        currency: StoreCurrency.EGP,
        originalPriceMinor: 50000,
        salePriceMinor: 40000,
        status: StoreProductStatus.PUBLISHED,
      });

    const pUsd = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'USD UI Kit',
        shortDescription: 'UI Kit priced in USD currency',
        description: 'Complete UI Kit with Tailwind components and Figma tokens.',
        categoryId,
        currency: StoreCurrency.USD,
        originalPriceMinor: 2900,
        status: StoreProductStatus.PUBLISHED,
      });

    // Mixed currencies must fail
    const mixedRes = await request(app)
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Ahmed Ali',
        customerEmail: 'ahmed@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        items: [
          { productId: pEgp.body.data.id, quantity: 1 },
          { productId: pUsd.body.data.id, quantity: 1 },
        ],
      });
    expect(mixedRes.status).toBe(400);

    // Valid checkout with extra manipulated fields ignored by backend
    const idempotencyKey = 'idem-checkout-0001';
    const agent = request.agent(app);
    const checkoutRes = await agent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Ahmed Ali',
        customerEmail: 'ahmed@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        idempotencyKey,
        // Attempted client-side manipulation:
        totalMinor: 1,
        paymentStatus: StorePaymentStatus.PAID,
        items: [{ productId: pEgp.body.data.id, quantity: 1, unitPriceMinor: 1 }],
      });

    expect(checkoutRes.status).toBe(201);
    const { order, accessToken } = checkoutRes.body.data;
    expect(order.totalMinor).toBe(40000); // Server price enforced!
    expect(order.paymentStatus).toBe(StorePaymentStatus.PENDING);
    expect(order.orderStatus).toBe(StoreOrderStatus.AWAITING_PAYMENT);
    expect(order.paymentMethod).toBe(StorePaymentMethod.WHATSAPP);
    // Token MUST NOT be returned in JSON; it must be in HttpOnly Set-Cookie
    expect(accessToken).toBeUndefined();
    const setCookies = checkoutRes.headers['set-cookie'] as unknown as string[];
    expect(Array.isArray(setCookies)).toBe(true);
    expect(setCookies[0]).toContain(`fc_guest_${order.orderNumber}=`);
    expect(setCookies[0]).toContain('HttpOnly');
    expect(setCookies[0]).toContain('SameSite=Lax');

    // Duplicate idempotencyKey replays existing order without creating a second one
    const replayRes = await agent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Ahmed Ali',
        customerEmail: 'ahmed@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        idempotencyKey,
        items: [{ productId: pEgp.body.data.id, quantity: 1 }],
      });
    expect(replayRes.status).toBe(201);
    expect(replayRes.body.data.isDuplicateReplay).toBe(true);
    expect(replayRes.body.data.accessToken).toBeUndefined();
    expect(replayRes.body.data.order.id).toBe(order.id);
    expect(dbState.orders.length).toBe(1);

    // Place a SECOND order in the same browser -> both orders remain accessible!
    const order2Res = await agent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Ahmed Ali',
        customerEmail: 'ahmed@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        items: [{ productId: pUsd.body.data.id, quantity: 1 }],
      });
    expect(order2Res.status).toBe(201);
    const order2 = order2Res.body.data.order;

    const myOrdersRes = await agent.get('/api/v1/public/store/orders/my-orders');
    expect(myOrdersRes.status).toBe(200);
    expect(myOrdersRes.body.data.length).toBe(2);

    // CSRF Protection: untrusted Origin is rejected with 403
    const csrfBlocked = await agent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'https://evil-attacker.example')
      .send({
        customerName: 'Ahmed Ali',
        customerEmail: 'ahmed@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        items: [{ productId: pEgp.body.data.id, quantity: 1 }],
      });
    expect(csrfBlocked.status).toBe(403);

    // CORS credentials work with allowed origin
    const corsOk = await request(app)
      .get('/api/v1/public/store/settings')
      .set('Origin', 'http://localhost:3000');
    expect(corsOk.headers['access-control-allow-origin']).toBe('http://localhost:3000');
    expect(corsOk.headers['access-control-allow-credentials']).toBe('true');

    // Without cookie -> 403
    const getWithoutCookie = await request(app)
      .get(`/api/v1/public/store/orders/${order.orderNumber}`);
    expect(getWithoutCookie.status).toBe(403);

    // With HttpOnly Cookie via agent -> 200
    const cookieVerify = await agent
      .get(`/api/v1/public/store/orders/${order.orderNumber}`);
    expect(cookieVerify.status).toBe(200);
    expect(cookieVerify.body.data.orderNumber).toBe(order.orderNumber);
    expect(cookieVerify.body.data.accessTokenHash).toBeUndefined();

    // Token Lifecycle: EDITOR cannot reissue/revoke; ADMIN issues single-use claimCode (never raw token)
    const editorReissue = await request(app)
      .post(`/api/v1/admin/store/orders/${order.id}/token/reissue`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({});
    expect(editorReissue.status).toBe(403);

    const reissueRes = await request(app)
      .post(`/api/v1/admin/store/orders/${order.id}/token/reissue`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'Customer requested new link' });
    expect(reissueRes.status).toBe(200);
    expect(reissueRes.body.data.accessToken).toBeUndefined();
    const { claimCode } = reissueRes.body.data;
    expect(claimCode).toBeTruthy();

    // Old cookie immediately fails after rotation
    const oldCookieFail = await agent
      .get(`/api/v1/public/store/orders/${order.orderNumber}`);
    expect(oldCookieFail.status).toBe(403);

    // Customer claims new HttpOnly cookie once
    const claimAgent = request.agent(app);
    const claimRes = await claimAgent
      .post('/api/v1/public/store/orders/claim')
      .set('Origin', 'http://localhost:3000')
      .send({ claimCode });
    expect(claimRes.status).toBe(200);
    expect(claimRes.body.data.accessToken).toBeUndefined();
    expect(claimRes.headers['set-cookie']?.[0]).toContain('HttpOnly');

    // Reusing the same claimCode fails (403)
    const reuseClaim = await request(app)
      .post('/api/v1/public/store/orders/claim')
      .set('Origin', 'http://localhost:3000')
      .send({ claimCode });
    expect(reuseClaim.status).toBe(403);

    // New cookie works on Order 1, while Order 2 cookie on original agent still works!
    const newCookieOk = await claimAgent
      .get(`/api/v1/public/store/orders/${order.orderNumber}`);
    expect(newCookieOk.status).toBe(200);

    const order2StillOk = await agent
      .get(`/api/v1/public/store/orders/${order2.orderNumber}`);
    expect(order2StillOk.status).toBe(200);

    // Revoke token -> fails and clears cookie
    const revokeTokenRes = await request(app)
      .post(`/api/v1/admin/store/orders/${order.id}/token/revoke`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'Security revoke' });
    expect(revokeTokenRes.status).toBe(200);

    const revokedFail = await claimAgent
      .get(`/api/v1/public/store/orders/${order.orderNumber}`);
    expect(revokedFail.status).toBe(403);
  });

  it('enforces admin-only payment confirmation, private R2 uploads, and download limits/expiry', async () => {
    const cat = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Full Stack' });
    const prodRes = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Khamsa LMS',
        shortDescription: 'Complete LMS platform source code',
        description: 'Full-stack LMS with video streaming, quizzes, and certificates.',
        categoryId: cat.body.data.id,
        currency: StoreCurrency.EGP,
        originalPriceMinor: 90000,
        status: StoreProductStatus.PUBLISHED,
      });
    const productId = prodRes.body.data.id;

    // Upload private ZIP file to R2 private bucket
    const uploadRes = await request(app)
      .post(`/api/v1/admin/store/downloads/products/${productId}/files`)
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('file', Buffer.from('PK\x03\x04fake-zip-content'), {
        filename: 'khamsa-lms-v1.zip',
        contentType: 'application/zip',
      });
    expect(uploadRes.status).toBe(201);
    const fileId = uploadRes.body.data.id;
    expect(r2SendMock).toHaveBeenCalledTimes(1);

    // Unsupported file type (.exe) must be rejected
    const badUpload = await request(app)
      .post(`/api/v1/admin/store/downloads/products/${productId}/files`)
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('file', Buffer.from('MZ'), {
        filename: 'malware.exe',
        contentType: 'application/x-msdownload',
      });
    expect(badUpload.status).toBe(400);

    // Guest places order (cookie stored in agent)
    const dlAgent = request.agent(app);
    const checkoutRes = await dlAgent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Sara Mohamed',
        customerEmail: 'sara@example.com',
        customerPhone: '+201099999999',
        customerCountry: 'Egypt',
        items: [{ productId, quantity: 1 }],
      });
    const { order } = checkoutRes.body.data;

    // Unpaid customer CANNOT list or generate downloads
    const unpaidDl = await dlAgent
      .post('/api/v1/public/store/downloads/generate')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        productId,
        fileId,
      });
    expect(unpaidDl.status).toBe(403);

    // Non-admin CANNOT confirm payment
    const unauthConfirm = await request(app)
      .post(`/api/v1/admin/store/payments/orders/${order.id}/confirm`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({ reference: 'WA-123' });
    expect(unauthConfirm.status).toBe(403);

    // Admin confirms payment -> provisions entitlement
    const confirmRes = await request(app)
      .post(`/api/v1/admin/store/payments/orders/${order.id}/confirm`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reference: 'VODAFONE-CASH-9911' });
    expect(confirmRes.status).toBe(200);
    expect(confirmRes.body.data.paymentStatus).toBe(StorePaymentStatus.PAID);

    // Email alone CANNOT list or download paid files (403)
    const emailOnlyDl = await request(app)
      .post('/api/v1/public/store/downloads/list')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        email: 'sara@example.com',
      });
    expect(emailOnlyDl.status).toBe(403);

    // Paid customer CAN generate signed URL using HttpOnly cookie (limit is 2 from settings)
    const dl1 = await dlAgent
      .post('/api/v1/public/store/downloads/generate')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        productId,
        fileId,
      });
    expect(dl1.status).toBe(200);
    expect(dl1.body.data.downloadUrl).toContain('X-Amz-Expires=120');
    expect(dl1.body.data.remainingDownloads).toBe(1);

    const dl2 = await dlAgent
      .post('/api/v1/public/store/downloads/generate')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        productId,
        fileId,
      });
    expect(dl2.status).toBe(200);
    expect(dl2.body.data.remainingDownloads).toBe(0);

    // 3rd download exceeds limit -> 403
    const dl3 = await dlAgent
      .post('/api/v1/public/store/downloads/generate')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        productId,
        fileId,
      });
    expect(dl3.status).toBe(403);

    // Expired entitlement -> 403
    dbState.downloads[0].downloadCount = 0;
    dbState.downloads[0].expiresAt = new Date(Date.now() - 1000);
    const expiredDl = await dlAgent
      .post('/api/v1/public/store/downloads/generate')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        productId,
        fileId,
      });
    expect(expiredDl.status).toBe(403);

    // Admin analytics aggregates PAID orders only and separates EGP & USD
    const analyticsRes = await request(app)
      .get('/api/v1/admin/store/analytics?period=all')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(analyticsRes.status).toBe(200);
    expect(analyticsRes.body.data.revenueByCurrency.EGP.totalMinor).toBe(90000);
    expect(analyticsRes.body.data.revenueByCurrency.USD.totalMinor).toBe(0);
    expect(analyticsRes.body.data.summary.paidOrders).toBe(1);

    // Admin download monitoring: list, extend, revoke, history (EDITOR blocked)
    const editorDlList = await request(app)
      .get('/api/v1/admin/store/downloads')
      .set('Authorization', `Bearer ${editorToken}`);
    expect(editorDlList.status).toBe(403);

    const adminDlList = await request(app)
      .get('/api/v1/admin/store/downloads')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminDlList.status).toBe(200);
    expect(adminDlList.body.data.items.length).toBe(1);
    const entitlementId = adminDlList.body.data.items[0].id;

    const extendRes = await request(app)
      .post(`/api/v1/admin/store/downloads/${entitlementId}/extend`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ extendDays: 15, newDownloadLimit: 10 });
    expect(extendRes.status).toBe(200);
    expect(extendRes.body.data.downloadLimit).toBe(10);

    const revokeRes = await request(app)
      .patch(`/api/v1/admin/store/downloads/${entitlementId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ isActive: false, reason: 'Abuse check' });
    expect(revokeRes.status).toBe(200);

    const revokedDl = await dlAgent
      .post('/api/v1/public/store/downloads/generate')
      .set('Origin', 'http://localhost:3000')
      .send({
        orderNumber: order.orderNumber,
        productId,
        fileId,
      });
    expect(revokedDl.status).toBe(403);

    const historyRes = await request(app)
      .get(`/api/v1/admin/store/downloads/${entitlementId}/history`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(historyRes.status).toBe(200);
    expect(historyRes.body.data.history.length).toBeGreaterThan(0);
  });

  it('tracks funnel events safely, rejects client payment spoofing, and neutralizes CSV formula injection', async () => {
    const cat = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Analytics Cat' });
    const prod = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Analytics Product',
        shortDescription: 'Product for funnel and CSV testing',
        description: 'Detailed description for analytics and CSV testing.',
        categoryId: cat.body.data.id,
        currency: StoreCurrency.USD,
        originalPriceMinor: 5000,
        status: StoreProductStatus.PUBLISHED,
      });
    const productId = prod.body.data.id;

    // 1. Reject spoofed PAYMENT_CONFIRMED from frontend
    const spoofRes = await request(app)
      .post('/api/v1/public/store/analytics/events')
      .send({
        eventType: 'PAYMENT_CONFIRMED',
        productId,
        sessionId: 'sid_test_123456',
      });
    expect(spoofRes.status).toBe(400);

    // 2. Accept PRODUCT_VIEW and deduplicate rapid repeat
    const view1 = await request(app)
      .post('/api/v1/public/store/analytics/events')
      .send({
        eventType: 'PRODUCT_VIEW',
        productId,
        sessionId: 'sid_test_123456',
        currency: StoreCurrency.USD,
      });
    expect(view1.status).toBe(201);
    expect(view1.body.data.recorded).toBe(true);

    const view2 = await request(app)
      .post('/api/v1/public/store/analytics/events')
      .send({
        eventType: 'PRODUCT_VIEW',
        productId,
        sessionId: 'sid_test_123456',
      });
    expect(view2.status).toBe(201);
    expect(view2.body.data.deduplicated).toBe(true);

    // 3. Create order with formula-injection customer name and confirm payment
    const orderRes = await request(app)
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: '=CMD("calc")',
        customerEmail: 'csv@example.com',
        customerPhone: '+201011122233',
        customerCountry: 'Egypt',
        analyticsSessionId: 'sid_test_123456',
        items: [{ productId, quantity: 1 }],
      });
    expect(orderRes.status).toBe(201);

    await request(app)
      .post(`/api/v1/admin/store/payments/orders/${orderRes.body.data.order.id}/confirm`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reference: 'USD-REF-1' });

    // 4. Export CSV (ADMIN only) and verify formula neutralization
    const editorCsv = await request(app)
      .get('/api/v1/admin/store/analytics/export-csv?report=orders')
      .set('Authorization', `Bearer ${editorToken}`);
    expect(editorCsv.status).toBe(403);

    const adminCsv = await request(app)
      .get('/api/v1/admin/store/analytics/export-csv?report=orders')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(adminCsv.status).toBe(200);
    expect(adminCsv.text).toContain(`"'=CMD(""calc"")"`);
  });

  it('prevents concurrent download-limit bypass, duplicate payment confirmation, and unauthenticated admin access', async () => {
    // 1. Unauthenticated admin access -> 401
    const unauth = await request(app).get('/api/v1/admin/store/orders');
    expect(unauth.status).toBe(401);

    const cat = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Concurrency Cat' });

    const prod = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Concurrent Zip Product',
        shortDescription: 'Testing atomic download limits under concurrency',
        description: 'Detailed description for concurrent download testing.',
        categoryId: cat.body.data.id,
        currency: StoreCurrency.EGP,
        originalPriceMinor: 30000,
        status: StoreProductStatus.PUBLISHED,
      });
    const productId = prod.body.data.id;

    const upRes = await request(app)
      .post(`/api/v1/admin/store/downloads/products/${productId}/files`)
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('file', Buffer.from('PK\x03\x04zip'), {
        filename: 'concurrent.zip',
        contentType: 'application/zip',
      });
    const fileId = upRes.body.data.id;

    const concAgent = request.agent(app);
    const orderRes = await concAgent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Concurrent User',
        customerEmail: 'conc@example.com',
        customerPhone: '+201055555555',
        customerCountry: 'Egypt',
        items: [{ productId, quantity: 1 }],
      });
    const { order } = orderRes.body.data;

    // Invalid status transition before payment -> 400
    const badTransition = await request(app)
      .patch(`/api/v1/admin/store/orders/${order.id}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ orderStatus: StoreOrderStatus.COMPLETED });
    expect(badTransition.status).toBe(400);

    // Confirm payment once -> 200; duplicate confirm -> 409
    const confirm1 = await request(app)
      .post(`/api/v1/admin/store/payments/orders/${order.id}/confirm`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reference: 'REF-1' });
    expect(confirm1.status).toBe(200);

    const confirm2 = await request(app)
      .post(`/api/v1/admin/store/payments/orders/${order.id}/confirm`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reference: 'REF-2' });
    expect(confirm2.status).toBe(409);

    // Fire 5 concurrent download requests when downloadLimit = 2
    const results = await Promise.all(
      Array.from({ length: 5 }).map(() =>
        concAgent
          .post('/api/v1/public/store/downloads/generate')
          .set('Origin', 'http://localhost:3000')
          .send({
            orderNumber: order.orderNumber,
            productId,
            fileId,
          }),
      ),
    );

    const okCount = results.filter(r => r.status === 200).length;
    const rejectedCount = results.filter(r => r.status === 403).length;
    expect(okCount).toBe(2);
    expect(rejectedCount).toBe(3);
  });

  it('enforces CSPRNG hashed claim codes (never in URL), atomic concurrency, CSRF missing-origin rejection, and legacy order compatibility', async () => {
    const cat = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Security Hardening Cat' });

    const prod = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Hardened Product',
        shortDescription: 'Testing CSPRNG claim code and CSRF hardening',
        description: 'Full description for security hardening verification.',
        categoryId: cat.body.data.id,
        currency: StoreCurrency.EGP,
        originalPriceMinor: 25000,
        status: StoreProductStatus.PUBLISHED,
      });

    // 1. CSRF: POST without Origin or Referer -> 403
    const missingOriginRes = await request(app)
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({
        customerName: 'No Origin',
        customerEmail: 'noorigin@example.com',
        customerPhone: '+201000000001',
        customerCountry: 'Egypt',
        items: [{ productId: prod.body.data.id, quantity: 1 }],
      });
    expect(missingOriginRes.status).toBe(403);

    // 2. Create order with valid Origin
    const orderAgent = request.agent(app);
    const checkoutRes = await orderAgent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Hardened User',
        customerEmail: 'hardened@example.com',
        customerPhone: '+201022223333',
        customerCountry: 'Egypt',
        items: [{ productId: prod.body.data.id, quantity: 1 }],
      });
    expect(checkoutRes.status).toBe(201);
    const order = checkoutRes.body.data.order;

    // 3. Admin issues CSPRNG claimCode (never returned as URL, stored only as hash)
    const reissueRes = await request(app)
      .post(`/api/v1/admin/store/orders/${order.id}/token/reissue`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ claimExpiryMinutes: 15 });
    expect(reissueRes.status).toBe(200);
    const { claimCode } = reissueRes.body.data;
    expect(claimCode).toBeTruthy();
    expect(claimCode).not.toContain('http');
    expect(claimCode).not.toContain('?');
    expect(reissueRes.body.data.claimUrl).toBeUndefined();

    // DB stores hash only, never raw claimCode
    const storedOrder = dbState.orders.find(o => o.id === order.id);
    expect(storedOrder.claimCodeHash).toBeTruthy();
    expect(storedOrder.claimCodeHash).not.toBe(claimCode);

    // 4. Invalid claimCode -> 403 without revealing order details
    const invalidClaim = await request(app)
      .post('/api/v1/public/store/orders/claim')
      .set('Origin', 'http://localhost:3000')
      .send({ claimCode: 'invalid_claim_code_1234567890' });
    expect(invalidClaim.status).toBe(403);
    expect(invalidClaim.body.data).toBeUndefined();

    // 5. Expired claimCode -> 403 without revealing order details
    storedOrder.claimCodeExpiresAt = new Date(Date.now() - 5000);
    const expiredClaim = await request(app)
      .post('/api/v1/public/store/orders/claim')
      .set('Origin', 'http://localhost:3000')
      .send({ claimCode });
    expect(expiredClaim.status).toBe(403);
    expect(expiredClaim.body.data).toBeUndefined();

    // 6. Reissue fresh claimCode and fire 2 CONCURRENT POST /claim requests -> only 1 succeeds!
    const reissue2 = await request(app)
      .post(`/api/v1/admin/store/orders/${order.id}/token/reissue`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ claimExpiryMinutes: 30 });
    const freshClaimCode = reissue2.body.data.claimCode;

    const [c1, c2] = await Promise.all([
      request(app)
        .post('/api/v1/public/store/orders/claim')
        .set('Origin', 'http://localhost:3000')
        .send({ claimCode: freshClaimCode }),
      request(app)
        .post('/api/v1/public/store/orders/claim')
        .set('Origin', 'http://localhost:3000')
        .send({ claimCode: freshClaimCode }),
    ]);

    const statuses = [c1.status, c2.status].sort();
    expect(statuses).toEqual([200, 403]);
    const winner = c1.status === 200 ? c1 : c2;
    expect(winner.headers['set-cookie']?.[0]).toContain('HttpOnly');

    // 7. Legacy / old order compatibility: order with tokenExpiresAt: null remains accessible
    const legacyRawToken = 'legacy_valid_token_with_32_plus_characters_12345';
    const legacyHash = crypto
      .createHmac(
        'sha256',
        process.env.DOWNLOAD_TOKEN_SECRET ||
          'fivecode_store_download_token_secret_key_32chars!',
      )
      .update(legacyRawToken)
      .digest('hex');

    dbState.orders.push({
      id: crypto.randomUUID(),
      orderNumber: 'FC-2025-000001',
      customerName: 'Legacy Customer',
      customerEmail: 'legacy@example.com',
      customerPhone: '+201000000099',
      customerCountry: 'Egypt',
      currency: StoreCurrency.EGP,
      subtotalMinor: 10000,
      discountMinor: 0,
      totalMinor: 10000,
      paymentMethod: StorePaymentMethod.WHATSAPP,
      paymentStatus: StorePaymentStatus.PAID,
      orderStatus: StoreOrderStatus.COMPLETED,
      accessTokenHash: legacyHash,
      tokenCreatedAt: new Date('2025-01-01T00:00:00Z'),
      tokenExpiresAt: null,
      tokenRevokedAt: null,
      createdAt: new Date('2025-01-01T00:00:00Z'),
      updatedAt: new Date('2025-01-01T00:00:00Z'),
    });

    const legacyRes = await request(app)
      .get('/api/v1/public/store/orders/FC-2025-000001')
      .set('Cookie', [`fc_guest_FC-2025-000001=${legacyRawToken}`]);
    expect(legacyRes.status).toBe(200);
    expect(legacyRes.body.data.orderNumber).toBe('FC-2025-000001');
  });

  it('Phase 11: supports software product types, payment-gated CSPRNG licensing, activation limits, installation workflow, versions, and custom quotes', async () => {
    const cat = await request(app)
      .post('/api/v1/admin/store/categories')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ name: 'Software Systems' });

    // Invalid productType / deliveryType -> 400
    const badProd = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Bad System',
        shortDescription: 'Invalid type validation check',
        description: 'Detailed description for invalid type check.',
        categoryId: cat.body.data.id,
        productType: 'INVALID_TYPE',
        originalPriceMinor: 50000,
      });
    expect(badProd.status).toBe(400);

    // Create SOFTWARE_SYSTEM (Pharmacy Management) with LICENSE_ACTIVATION + INSTALLATION_SERVICE
    const sysProdRes = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Pharmacy Management System Pro',
        shortDescription: 'Complete pharmacy POS, inventory, and licensing system',
        description: 'Full pharmacy management software system with license activation.',
        categoryId: cat.body.data.id,
        productType: StoreProductType.SOFTWARE_SYSTEM,
        deliveryType: StoreDeliveryType.LICENSE_ACTIVATION,
        supportedDeliveryTypes: [
          StoreDeliveryType.LICENSE_ACTIVATION,
          StoreDeliveryType.INSTALLATION_SERVICE,
        ],
        licenseType: StoreLicenseType.MULTI_DEVICE,
        maxActivations: 2,
        licenseDurationDays: 365,
        installationRequired: true,
        supportDurationDays: 180,
        updatePolicy: StoreUpdatePolicy.FREE_LIFETIME,
        documentationUrl: 'https://docs.khamsaprogramming.com/pharmacy',
        currency: StoreCurrency.EGP,
        originalPriceMinor: 250000,
        status: StoreProductStatus.PUBLISHED,
      });
    expect(sysProdRes.status).toBe(201);
    const sysProd = sysProdRes.body.data;

    // Upload private file for version update testing
    await request(app)
      .post(`/api/v1/admin/store/downloads/products/${sysProd.id}/files`)
      .set('Authorization', `Bearer ${adminToken}`)
      .attach('file', Buffer.from('PK\x03\x04installer'), {
        filename: 'pharmacy-v1.zip',
        contentType: 'application/zip',
      });

    // Create CUSTOM_SOFTWARE product with CUSTOM_QUOTE
    const quoteProdRes = await request(app)
      .post('/api/v1/admin/store/products')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Custom ERP Development',
        shortDescription: 'Tailored ERP system built to your exact business workflow',
        description: 'Custom enterprise software development service.',
        categoryId: cat.body.data.id,
        productType: StoreProductType.CUSTOM_SOFTWARE,
        deliveryType: StoreDeliveryType.CUSTOM_QUOTE,
        currency: StoreCurrency.USD,
        originalPriceMinor: 0,
        status: StoreProductStatus.PUBLISHED,
      });
    expect(quoteProdRes.status).toBe(201);
    const quoteProd = quoteProdRes.body.data;

    // CUSTOM_QUOTE product cannot be ordered via instant checkout -> 400
    const blockedCheckout = await request(app)
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Quote User',
        customerEmail: 'quote@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        items: [{ productId: quoteProd.id, quantity: 1 }],
      });
    expect(blockedCheckout.status).toBe(400);

    // Submit quote request -> 201
    const quoteSubmit = await request(app)
      .post('/api/v1/public/store/quotes')
      .set('Origin', 'http://localhost:3000')
      .send({
        productId: quoteProd.id,
        customerName: 'Quote User',
        customerEmail: 'quote@example.com',
        customerPhone: '+201012345678',
        customerCountry: 'Egypt',
        requirements: 'Need custom multi-branch ERP with accounting module',
      });
    expect(quoteSubmit.status).toBe(201);
    expect(quoteSubmit.body.data.status).toBe(StoreQuoteStatus.PENDING);

    // Customer checks out Pharmacy System
    const custAgent = request.agent(app);
    const orderRes = await custAgent
      .post('/api/v1/public/store/orders/checkout')
      .set('Authorization', `Bearer ${customerToken}`)
      .set('Origin', 'http://localhost:3000')
      .send({
        customerName: 'Dr. Tarek',
        customerEmail: 'tarek@pharmacy.eg',
        customerPhone: '+201098765432',
        customerCountry: 'Egypt',
        items: [
          {
            productId: sysProd.id,
            quantity: 1,
            deliveryType: StoreDeliveryType.LICENSE_ACTIVATION,
          },
        ],
      });
    expect(orderRes.status).toBe(201);
    const order = orderRes.body.data.order;

    // Before payment confirmation: NO license issued!
    expect(dbState.licenses.length).toBe(0);

    // Confirm payment -> issues exactly 1 license (hashed only)
    const confirmRes = await request(app)
      .post(`/api/v1/admin/store/payments/orders/${order.id}/confirm`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reference: 'BANK-PHARM-1' });
    expect(confirmRes.status).toBe(200);
    expect(dbState.licenses.length).toBe(1);
    const licenseId = dbState.licenses[0].id;
    expect(dbState.licenses[0].licenseKeyHash).toBeTruthy();

    // Duplicate payment confirmation -> 409 and still only 1 license
    const dupConfirm = await request(app)
      .post(`/api/v1/admin/store/payments/orders/${order.id}/confirm`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reference: 'BANK-PHARM-2' });
    expect(dupConfirm.status).toBe(409);
    expect(dbState.licenses.length).toBe(1);

    // Customer isolation: unrelated browser cannot see or rotate Dr. Tarek's license
    const strangerList = await request(app).get('/api/v1/public/store/licenses/my-licenses');
    expect(strangerList.status).toBe(200);
    expect(strangerList.body.data.licenses.length).toBe(0);

    const strangerRotate = await request(app)
      .post(`/api/v1/public/store/licenses/${licenseId}/rotate-key`)
      .set('Origin', 'http://localhost:3000');
    expect(strangerRotate.status).toBe(403);

    // Authorized customer lists license and rotates/reveals raw key once
    const myLicRes = await custAgent.get('/api/v1/public/store/licenses/my-licenses');
    expect(myLicRes.status).toBe(200);
    expect(myLicRes.body.data.licenses.length).toBe(1);

    const rotateRes = await custAgent
      .post(`/api/v1/public/store/licenses/${licenseId}/rotate-key`)
      .set('Origin', 'http://localhost:3000');
    expect(rotateRes.status).toBe(200);
    const rawKey = rotateRes.body.data.rawLicenseKey;
    expect(rawKey).toMatch(/^FC-/);
    expect(dbState.licenses[0].licenseKeyHash).not.toBe(rawKey);

    // Activate on device 1 & device 2 (maxActivations = 2)
    const act1 = await request(app)
      .post('/api/v1/public/store/licenses/activate')
      .send({ licenseKey: rawKey, identifier: 'POS-TERM-01', activationType: 'DEVICE' });
    expect(act1.status).toBe(200);
    expect(act1.body.data.currentActivations).toBe(1);

    // Duplicate activation on same device is idempotent (still 1)
    const act1Dup = await request(app)
      .post('/api/v1/public/store/licenses/activate')
      .send({ licenseKey: rawKey, identifier: 'POS-TERM-01', activationType: 'DEVICE' });
    expect(act1Dup.status).toBe(200);
    expect(act1Dup.body.data.alreadyActive).toBe(true);
    expect(act1Dup.body.data.currentActivations).toBe(1);

    const act2 = await request(app)
      .post('/api/v1/public/store/licenses/activate')
      .send({ licenseKey: rawKey, identifier: 'POS-TERM-02', activationType: 'DEVICE' });
    expect(act2.status).toBe(200);
    expect(act2.body.data.currentActivations).toBe(2);

    // 3rd device exceeds maxActivations -> 403
    const act3 = await request(app)
      .post('/api/v1/public/store/licenses/activate')
      .send({ licenseKey: rawKey, identifier: 'POS-TERM-03', activationType: 'DEVICE' });
    expect(act3.status).toBe(403);

    // Admin permissions: EDITOR blocked (403); ADMIN can revoke, restore, extend, reset
    const editorLic = await request(app)
      .get('/api/v1/admin/store/licenses')
      .set('Authorization', `Bearer ${editorToken}`);
    expect(editorLic.status).toBe(403);

    const revokeLic = await request(app)
      .post(`/api/v1/admin/store/licenses/${licenseId}/revoke`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ reason: 'Test revoke' });
    expect(revokeLic.status).toBe(200);

    // Revoked license cannot validate or activate
    const valRevoked = await request(app)
      .post('/api/v1/public/store/licenses/validate')
      .send({ licenseKey: rawKey });
    expect(valRevoked.status).toBe(200);
    expect(valRevoked.body.data.valid).toBe(false);
    expect(valRevoked.body.data.status).toBe(StoreLicenseStatus.REVOKED);

    // Restore license & update installation status
    const restoreLic = await request(app)
      .post(`/api/v1/admin/store/licenses/${licenseId}/restore`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(restoreLic.status).toBe(200);

    const instRes = await request(app)
      .patch(`/api/v1/admin/store/orders/${order.id}/items/${order.items[0].id}/installation`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        installationStatus: StoreInstallationStatus.COMPLETED,
        installationNotes: 'Installed on client server',
      });
    expect(instRes.status).toBe(200);
    expect(instRes.body.data.installationStatus).toBe(StoreInstallationStatus.COMPLETED);

    // Versions: publish free update v1.1.0 & paid update v2.0.0
    const verFree = await request(app)
      .post(`/api/v1/admin/store/versions/product/${sysProd.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        version: '1.1.0',
        changelog: ['Added barcode scanner support'],
        isPaidUpdate: false,
      });
    expect(verFree.status).toBe(201);

    const verPaid = await request(app)
      .post(`/api/v1/admin/store/versions/product/${sysProd.id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        version: '2.0.0',
        changelog: ['Major cloud sync architecture'],
        isPaidUpdate: true,
      });
    expect(verPaid.status).toBe(201);

    // Customer downloads free update -> 200; paid update -> 403
    const dlFree = await custAgent
      .post(`/api/v1/public/store/versions/product/${sysProd.id}/${verFree.body.data.id}/download`)
      .set('Origin', 'http://localhost:3000');
    expect(dlFree.status).toBe(200);

    const dlPaid = await custAgent
      .post(`/api/v1/public/store/versions/product/${sysProd.id}/${verPaid.body.data.id}/download`)
      .set('Origin', 'http://localhost:3000');
    expect(dlPaid.status).toBe(403);
  });
});
