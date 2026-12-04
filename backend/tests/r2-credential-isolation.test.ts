import { describe, it, expect, vi, beforeEach } from 'vitest';
import { validateProductionR2Isolation } from '../src/config/env.config';
import { createIsolatedR2Clients } from '../src/config/r2.config';

const cmsSendSpy = vi.fn(async () => ({}));
const storeSendSpy = vi.fn(async () => ({}));

vi.mock('../src/config/r2.config', async importOriginal => {
  const actual = await importOriginal<typeof import('../src/config/r2.config')>();
  return {
    ...actual,
    r2CmsClient: { send: (...args: unknown[]) => cmsSendSpy(...args) },
    r2Client: { send: (...args: unknown[]) => cmsSendSpy(...args) },
    r2StorePrivateClient: { send: (...args: unknown[]) => storeSendSpy(...args) },
    R2_CONFIG: {
      bucketName: 'khamsa-cms',
      privateBucketName: 'fivecode-store-staging',
      publicUrl: 'https://pub-test.r2.dev',
    },
  };
});

vi.mock('@aws-sdk/s3-request-presigner', () => ({
  getSignedUrl: vi.fn(async (client: unknown, cmd: { input?: { Bucket?: string } }) => {
    // Track which client instance was passed to getSignedUrl
    const isStoreClient = client && (client as { send?: unknown }).send !== undefined;
    if (isStoreClient) {
      await (client as { send: (c: unknown) => Promise<unknown> }).send({
        __signedUrlCheck: true,
        Bucket: cmd?.input?.Bucket,
      });
    }
    return 'https://signed.example.r2.cloudflarestorage.com/test?X-Amz-Expires=120';
  }),
}));

vi.mock('../src/config/prisma.config', () => ({
  prisma: {
    media: {
      create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => ({
        id: 'media-1',
        ...data,
      })),
    },
  },
}));

import { PrivateStorageService } from '../src/modules/store/downloads/private-storage.service';
import { MediaService } from '../src/modules/media/media.service';

describe('R2 Credential Isolation — Independent CMS & Store Clients', () => {
  beforeEach(() => {
    cmsSendSpy.mockClear();
    storeSendSpy.mockClear();
  });

  it('constructs two distinct S3Client instances with strictly separate credentials', async () => {
    const { cmsClient, storePrivateClient } = createIsolatedR2Clients({
      cmsAccountId: 'cms-account-id',
      cmsAccessKeyId: 'cms-access-key',
      cmsSecretAccessKey: 'cms-secret-key',
      storeAccountId: 'store-account-id',
      storeAccessKeyId: 'store-access-key',
      storeSecretAccessKey: 'store-secret-key',
    });

    expect(cmsClient).not.toBe(storePrivateClient);
    const cmsCreds = await cmsClient.config.credentials();
    const storeCreds = await storePrivateClient.config.credentials();

    expect(cmsCreds.accessKeyId).toBe('cms-access-key');
    expect(cmsCreds.secretAccessKey).toBe('cms-secret-key');
    expect(storeCreds.accessKeyId).toBe('store-access-key');
    expect(storeCreds.secretAccessKey).toBe('store-secret-key');
    expect(cmsCreds.accessKeyId).not.toBe(storeCreds.accessKeyId);
  });

  it('PrivateStorageService uses ONLY r2StorePrivateClient and privateBucketName (never r2CmsClient)', async () => {
    const fakeFile = {
      originalname: 'guide-عربي.pdf',
      mimetype: 'application/pdf',
      size: 16,
      buffer: Buffer.from('0123456789abcdef'),
    } as Express.Multer.File;

    const uploaded = await PrivateStorageService.uploadPrivateFile(fakeFile, 'prod-123', '1.0.0');
    expect(storeSendSpy).toHaveBeenCalledTimes(1);
    expect(cmsSendSpy).toHaveBeenCalledTimes(0);
    expect((storeSendSpy.mock.calls[0][0] as { input: { Bucket: string } }).input.Bucket).toBe(
      'fivecode-store-staging',
    );

    await PrivateStorageService.generateSignedDownloadUrl(uploaded.key, 'guide-عربي.pdf');
    expect(storeSendSpy).toHaveBeenCalledTimes(2);
    expect(cmsSendSpy).toHaveBeenCalledTimes(0);

    await PrivateStorageService.deletePrivateFile(uploaded.key);
    expect(storeSendSpy).toHaveBeenCalledTimes(3);
    expect(cmsSendSpy).toHaveBeenCalledTimes(0);
  });

  it('CMS MediaService uses ONLY r2CmsClient and public CMS bucket (never r2StorePrivateClient)', async () => {
    const res = await MediaService.generatePresignedUploadUrl(
      { filename: 'cover.webp', contentType: 'image/webp', folder: 'articles' },
      'user-1',
    );
    expect(res.uploadUrl).toContain('signed.example');
    expect(cmsSendSpy).toHaveBeenCalledTimes(1);
    expect(storeSendSpy).toHaveBeenCalledTimes(0);
    expect((cmsSendSpy.mock.calls[0][0] as { Bucket: string }).Bucket).toBe('khamsa-cms');
  });

  it('rejects missing Store R2 credentials in production (no silent fallback to CMS credentials)', () => {
    expect(() =>
      validateProductionR2Isolation({
        R2_ACCESS_KEY_ID: 'cms-key-only',
        R2_SECRET_ACCESS_KEY: 'cms-secret-only',
        R2_PRIVATE_BUCKET_NAME: 'khamsa-store-private',
      }),
    ).toThrow(/R2_PRIVATE_ACCESS_KEY_ID.*R2_PRIVATE_SECRET_ACCESS_KEY/);
  });

  it('rejects reusing CMS R2_ACCESS_KEY_ID for Store R2_PRIVATE_ACCESS_KEY_ID in production', () => {
    expect(() =>
      validateProductionR2Isolation({
        R2_ACCESS_KEY_ID: 'shared-key-violation',
        R2_SECRET_ACCESS_KEY: 'cms-secret',
        R2_PRIVATE_ACCESS_KEY_ID: 'shared-key-violation',
        R2_PRIVATE_SECRET_ACCESS_KEY: 'store-secret',
        R2_PRIVATE_BUCKET_NAME: 'khamsa-store-private',
      }),
    ).toThrow(/must be independent from CMS R2_ACCESS_KEY_ID/);
  });

  it('accepts distinct CMS and Store R2 credentials in production', () => {
    expect(() =>
      validateProductionR2Isolation({
        R2_ACCESS_KEY_ID: 'cms-dedicated-key',
        R2_SECRET_ACCESS_KEY: 'cms-dedicated-secret',
        R2_PRIVATE_ACCESS_KEY_ID: 'store-dedicated-key',
        R2_PRIVATE_SECRET_ACCESS_KEY: 'store-dedicated-secret',
        R2_PRIVATE_BUCKET_NAME: 'khamsa-store-private',
      }),
    ).not.toThrow();
  });
});
