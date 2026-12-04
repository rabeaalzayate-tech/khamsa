import path from 'path';
import crypto from 'crypto';
import {
  PutObjectCommand,
  DeleteObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { r2StorePrivateClient, R2_CONFIG } from '../../../config/r2.config';
import { ApiError } from '../../../utils/api-error';
import { DigitalFileMeta } from '../store.types';

const PRIVATE_DOWNLOAD_URL_TTL_SECONDS = 120; // 2 minutes

export class PrivateStorageService {
  private static buildPrivateKey(productId: string, originalName: string): {
    key: string;
    filename: string;
  } {
    const ext = path.extname(originalName).toLowerCase();
    const randomHex = crypto.randomBytes(16).toString('hex');
    const filename = `${Date.now()}-${randomHex}${ext}`;
    const safeProductId = productId.replace(/[^a-zA-Z0-9_-]/g, '');
    const key = `products/${safeProductId}/${filename}`;
    return { key, filename };
  }

  static buildContentDisposition(rawFilename: string): string {
    const MAX_FILENAME_LENGTH = 180;
    const stripped = (rawFilename || '')
      .replace(/[\r\n"]/g, '')
      .trim();
    let cleaned = path.basename(stripped).replace(/[\r\n"]/g, '').trim() || 'download';

    if (cleaned.length > MAX_FILENAME_LENGTH) {
      const ext = path.extname(cleaned).slice(0, 20);
      const base = cleaned.slice(0, Math.max(1, MAX_FILENAME_LENGTH - ext.length));
      cleaned = `${base}${ext}`;
    }

    const asciiFallback = cleaned.replace(/[^\x20-\x7E]/g, '_') || 'download';
    const encodedUtf8 = encodeURIComponent(cleaned);
    return `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodedUtf8}`;
  }

  static async uploadPrivateFile(
    file: Express.Multer.File,
    productId: string,
    version = '1.0.0',
  ): Promise<DigitalFileMeta> {
    if (!file || !file.buffer || file.size <= 0) {
      throw ApiError.badRequest('A non-empty digital file is required');
    }

    const { key, filename } = this.buildPrivateKey(productId, file.originalname);

    const command = new PutObjectCommand({
      Bucket: R2_CONFIG.privateBucketName,
      Key: key,
      Body: file.buffer,
      ContentType: file.mimetype,
      ContentDisposition: this.buildContentDisposition(file.originalname),
    });

    try {
      await r2StorePrivateClient.send(command);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Storage upload failed';
      console.error('Private R2 Upload Error:', msg);
      throw ApiError.internal('Failed to upload digital product file to private storage');
    }

    return {
      id: crypto.randomUUID(),
      key,
      filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      size: file.size,
      version,
      uploadedAt: new Date().toISOString(),
    };
  }

  static async deletePrivateFile(key: string): Promise<void> {
    if (!key || key.includes('..')) {
      throw ApiError.badRequest('Invalid private storage key');
    }

    const command = new DeleteObjectCommand({
      Bucket: R2_CONFIG.privateBucketName,
      Key: key,
    });

    try {
      await r2StorePrivateClient.send(command);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Storage delete failed';
      console.error('Private R2 Delete Error:', msg);
      throw ApiError.internal('Failed to delete digital product file from private storage');
    }
  }

  static async generateSignedDownloadUrl(
    key: string,
    downloadFilename?: string,
    expiresInSeconds = PRIVATE_DOWNLOAD_URL_TTL_SECONDS,
  ): Promise<{ url: string; expiresInSeconds: number }> {
    if (!key || key.includes('..')) {
      throw ApiError.badRequest('Invalid private storage key');
    }

    const command = new GetObjectCommand({
      Bucket: R2_CONFIG.privateBucketName,
      Key: key,
      ResponseContentDisposition: this.buildContentDisposition(
        downloadFilename || path.basename(key),
      ),
    });

    try {
      const url = await getSignedUrl(r2StorePrivateClient, command, {
        expiresIn: expiresInSeconds,
      });
      return { url, expiresInSeconds };
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Signed URL error';
      console.error('Private R2 Signed URL Error:', msg);
      throw ApiError.internal('Failed to generate secure download link');
    }
  }
}
