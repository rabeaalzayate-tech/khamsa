import { env } from './env.config';

const PRODUCTION_DB_PATTERNS = [
  /prod/i,
  /production/i,
  /khamsa_cms_prod/i,
  /u180961711_khamsa_cms\b/i,
  /live/i,
];

export interface StagingSafetyOverrides {
  nodeEnv?: string;
  databaseUrl?: string;
  privateBucket?: string;
  stagingEnvironment?: string;
}

/**
 * Startup Safety Check for Staging & Integration Scripts:
 * Refuses to run if DATABASE_URL or R2_PRIVATE_BUCKET_NAME looks like Production,
 * even under NODE_ENV=test, without ever printing the full connection string or secrets.
 */
export function assertSafeStagingEnvironment(overrides?: StagingSafetyOverrides): void {
  const nodeEnv = overrides?.nodeEnv ?? env.NODE_ENV;
  const dbUrl = overrides?.databaseUrl ?? env.DATABASE_URL ?? '';
  const privateBucket = overrides?.privateBucket ?? env.R2_PRIVATE_BUCKET_NAME ?? '';
  const stagingFlag = overrides?.stagingEnvironment ?? process.env.STAGING_ENVIRONMENT;

  if (nodeEnv === 'production' && stagingFlag !== 'true') {
    throw new Error(
      'SAFETY ABORT: Staging verification cannot run with NODE_ENV=production unless STAGING_ENVIRONMENT=true.',
    );
  }

  if (/^khamsa-store-private$/i.test(privateBucket.trim())) {
    throw new Error(
      'SAFETY ABORT: R2_PRIVATE_BUCKET_NAME points to the Production private bucket (khamsa-store-private).',
    );
  }

  for (const pattern of PRODUCTION_DB_PATTERNS) {
    if (pattern.test(dbUrl)) {
      throw new Error(
        'SAFETY ABORT: DATABASE_URL matches a production naming pattern. Refusing to run staging tests.',
      );
    }
    if (pattern.test(privateBucket)) {
      throw new Error(
        'SAFETY ABORT: R2_PRIVATE_BUCKET_NAME matches a production naming pattern. Refusing to run staging tests.',
      );
    }
  }
}
