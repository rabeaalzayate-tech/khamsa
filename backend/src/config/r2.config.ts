import { S3Client } from '@aws-sdk/client-s3';
import { env } from './env.config';

export interface IsolatedR2ClientConfig {
  cmsAccountId: string;
  cmsAccessKeyId: string;
  cmsSecretAccessKey: string;
  storeAccountId: string;
  storeAccessKeyId: string;
  storeSecretAccessKey: string;
}

/**
 * Builds two strictly isolated S3Client instances:
 * - cmsClient: exclusively uses CMS R2 credentials (R2_ACCESS_KEY_ID / R2_SECRET_ACCESS_KEY).
 * - storePrivateClient: exclusively uses Store private R2 credentials
 *   (R2_PRIVATE_ACCESS_KEY_ID / R2_PRIVATE_SECRET_ACCESS_KEY) with NO silent fallback to CMS credentials.
 */
export function createIsolatedR2Clients(cfg: IsolatedR2ClientConfig) {
  const cmsClient = new S3Client({
    region: 'auto',
    endpoint: `https://${cfg.cmsAccountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: cfg.cmsAccessKeyId,
      secretAccessKey: cfg.cmsSecretAccessKey,
    },
  });

  const storePrivateClient = new S3Client({
    region: 'auto',
    endpoint: `https://${cfg.storeAccountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: cfg.storeAccessKeyId,
      secretAccessKey: cfg.storeSecretAccessKey,
    },
  });

  return { cmsClient, storePrivateClient };
}

const { cmsClient, storePrivateClient } = createIsolatedR2Clients({
  cmsAccountId: env.R2_ACCOUNT_ID,
  cmsAccessKeyId: env.R2_ACCESS_KEY_ID,
  cmsSecretAccessKey: env.R2_SECRET_ACCESS_KEY,
  storeAccountId: env.R2_PRIVATE_ACCOUNT_ID || env.R2_ACCOUNT_ID,
  storeAccessKeyId: env.R2_PRIVATE_ACCESS_KEY_ID,
  storeSecretAccessKey: env.R2_PRIVATE_SECRET_ACCESS_KEY,
});

/** Dedicated Cloudflare R2 client for CMS public media and CMS backups ONLY. */
export const r2CmsClient = cmsClient;

/**
 * Backward-compatible alias for legacy CMS consumers (media.service.ts, backup.service.ts).
 * Store private storage MUST NEVER use this client.
 */
export const r2Client = r2CmsClient;

/** Dedicated Cloudflare R2 client for FiveCode Store private digital files ONLY. */
export const r2StorePrivateClient = storePrivateClient;

export const R2_CONFIG = {
  bucketName: env.R2_BUCKET_NAME || 'khamsa-cms',
  privateBucketName: env.R2_PRIVATE_BUCKET_NAME || 'khamsa-store-private',
  publicUrl: (
    env.R2_PUBLIC_URL || 'https://pub-f9f474a915314796ac71ef9e5b4b78a0.r2.dev'
  ).replace(/\/$/, ''),
};
