import path from 'path';
import multer from 'multer';
import { ApiError } from '../../../utils/api-error';

const ALLOWED_EXTENSIONS = new Set([
  '.zip',
  '.pdf',
  '.tar',
  '.gz',
  '.tgz',
  '.7z',
  '.rar',
  '.txt',
  '.md',
  '.json',
]);

const ALLOWED_MIME_TYPES = new Set([
  'application/zip',
  'application/x-zip-compressed',
  'application/octet-stream',
  'application/pdf',
  'application/x-tar',
  'application/gzip',
  'application/x-gzip',
  'application/x-7z-compressed',
  'application/vnd.rar',
  'application/x-rar-compressed',
  'text/plain',
  'text/markdown',
  'application/json',
]);

export const MAX_PRIVATE_FILE_SIZE = 250 * 1024 * 1024; // 250 MB

export const privateFileUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_PRIVATE_FILE_SIZE,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return cb(
        ApiError.badRequest(
          `Unsupported file extension '${ext}'. Allowed: ${Array.from(ALLOWED_EXTENSIONS).join(', ')}`,
        ),
      );
    }

    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      return cb(
        ApiError.badRequest(
          `Unsupported MIME type '${file.mimetype}' for private digital product file.`,
        ),
      );
    }

    cb(null, true);
  },
});
