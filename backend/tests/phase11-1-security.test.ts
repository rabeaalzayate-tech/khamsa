import { describe, it, expect } from 'vitest';
import { PrivateStorageService } from '../src/modules/store/downloads/private-storage.service';
import { assertSafeStagingEnvironment } from '../src/config/staging-safety';
import { createPaginatedResult } from '../src/utils/pagination';

describe('Phase 11.1 — Content-Disposition Security & RFC 5987 Encoding', () => {
  it('encodes Arabic filenames safely with ASCII fallback and RFC 5987 UTF-8', () => {
    const header = PrivateStorageService.buildContentDisposition('دليل-البرمجة.pdf');
    expect(header).toMatch(/^attachment; filename="[^"]+"; filename\*=UTF-8''/);
    expect(header).toContain('filename="____-_______.pdf"');
    expect(header).toContain(encodeURIComponent('دليل-البرمجة.pdf'));
    expect(header).not.toMatch(/[\r\n]/);
  });

  it('encodes mixed Unicode and emoji filenames safely', () => {
    const header = PrivateStorageService.buildContentDisposition('مشروع_🚀_v2.zip');
    expect(header).toMatch(/^attachment; filename="[^"]+"; filename\*=UTF-8''/);
    expect(header).toContain(encodeURIComponent('مشروع_🚀_v2.zip'));
    expect(header).not.toMatch(/[\r\n]/);
  });

  it('strips double quotes to prevent parameter breakout', () => {
    const header = PrivateStorageService.buildContentDisposition('my"evil"file.zip');
    expect(header).toBe('attachment; filename="myevilfile.zip"; filename*=UTF-8\'\'myevilfile.zip');
  });

  it('blocks CRLF header injection attempts', () => {
    const header = PrivateStorageService.buildContentDisposition(
      'template.zip\r\nSet-Cookie: hacked=1\r\nX-Injected: true',
    );
    expect(header).not.toMatch(/[\r\n]/);
    expect(header.startsWith('attachment; filename="')).toBe(true);
  });

  it('falls back cleanly for empty or whitespace-only filenames', () => {
    expect(PrivateStorageService.buildContentDisposition('')).toBe(
      'attachment; filename="download"; filename*=UTF-8\'\'download',
    );
    expect(PrivateStorageService.buildContentDisposition('   \r\n  ')).toBe(
      'attachment; filename="download"; filename*=UTF-8\'\'download',
    );
  });

  it('clamps overly long filenames while preserving the file extension', () => {
    const longName = `${'a'.repeat(300)}.zip`;
    const header = PrivateStorageService.buildContentDisposition(longName);
    const match = header.match(/filename="([^"]+)"/);
    expect(match).not.toBeNull();
    expect(match![1].length).toBeLessThanOrEqual(180);
    expect(match![1].endsWith('.zip')).toBe(true);
    expect(header).not.toMatch(/[\r\n]/);
  });
});

describe('Phase 11.1 — Staging Safety Guard Matrix', () => {
  const STAGING_DB = 'mysql://user:pass@host:3306/u180961711_khamsa_staging';
  const PROD_DB = 'mysql://user:pass@host:3306/u180961711_khamsa_cms';
  const STAGING_BUCKET = 'fivecode-store-staging';
  const PROD_BUCKET = 'khamsa-store-private';

  it('ALLOWS staging DB + staging bucket under NODE_ENV=test', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'test',
        databaseUrl: STAGING_DB,
        privateBucket: STAGING_BUCKET,
      }),
    ).not.toThrow();
  });

  it('ALLOWS staging DB + staging bucket under NODE_ENV=staging', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'staging',
        databaseUrl: STAGING_DB,
        privateBucket: STAGING_BUCKET,
      }),
    ).not.toThrow();
  });

  it('BLOCKS Production DB (u180961711_khamsa_cms) even under NODE_ENV=test', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'test',
        databaseUrl: PROD_DB,
        privateBucket: STAGING_BUCKET,
      }),
    ).toThrow(/SAFETY ABORT/);
  });

  it('BLOCKS Production private bucket (khamsa-store-private) even under NODE_ENV=test', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'test',
        databaseUrl: STAGING_DB,
        privateBucket: PROD_BUCKET,
      }),
    ).toThrow(/SAFETY ABORT/);
  });

  it('BLOCKS Production DB under NODE_ENV=staging', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'staging',
        databaseUrl: PROD_DB,
        privateBucket: STAGING_BUCKET,
      }),
    ).toThrow(/SAFETY ABORT/);
  });

  it('BLOCKS Production private bucket under NODE_ENV=staging', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'staging',
        databaseUrl: STAGING_DB,
        privateBucket: PROD_BUCKET,
      }),
    ).toThrow(/SAFETY ABORT/);
  });

  it('BLOCKS NODE_ENV=production unless STAGING_ENVIRONMENT=true', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'production',
        databaseUrl: STAGING_DB,
        privateBucket: STAGING_BUCKET,
        stagingEnvironment: 'false',
      }),
    ).toThrow(/SAFETY ABORT/);
  });

  it('BLOCKS Production DB even when NODE_ENV=production and STAGING_ENVIRONMENT=true', () => {
    expect(() =>
      assertSafeStagingEnvironment({
        nodeEnv: 'production',
        databaseUrl: PROD_DB,
        privateBucket: STAGING_BUCKET,
        stagingEnvironment: 'true',
      }),
    ).toThrow(/SAFETY ABORT/);
  });
});

describe('Pagination Regression — createPaginatedResult(items, total, page, limit)', () => {
  it('returns valid pagination metadata when total=0, page=1, limit=12', () => {
    const res = createPaginatedResult([], 0, 1, 12);
    expect(res.items).toEqual([]);
    expect(res.pagination).toEqual({
      page: 1,
      limit: 12,
      total: 0,
      totalPages: 1,
      hasNextPage: false,
      hasPreviousPage: false,
    });
  });

  it('calculates totalPages and hasNextPage accurately for multi-page datasets', () => {
    const res = createPaginatedResult(['a', 'b'], 25, 2, 12);
    expect(res.pagination).toEqual({
      page: 2,
      limit: 12,
      total: 25,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: true,
    });
  });
});
