import { prisma } from '../../../config/prisma.config';
import { env } from '../../../config/env.config';
import { StoreCurrency } from '../store.types';
import { UpdateStoreSettingsDto } from './store-settings.validation';

export class StoreSettingsService {
  static async getOrCreateSettings() {
    let settings = await prisma.storeSettings.findFirst();

    if (!settings) {
      settings = await prisma.storeSettings.create({
        data: {
          storeName: 'FiveCode Store',
          storeDescription: 'متجر خمسة برمجة بالبلدي للمشاريع البرمجية والمنتجات الرقمية',
          whatsappNumber: env.STORE_WHATSAPP_NUMBER || '',
          defaultCurrency: StoreCurrency.EGP,
          supportedCurrencies: [StoreCurrency.EGP, StoreCurrency.USD],
          storeEmail: env.CONTACT_RECEIVER_EMAIL || null,
          orderNumberPrefix: 'FC',
          downloadExpiryDays: env.DEFAULT_DOWNLOAD_EXPIRY_DAYS,
          maxDownloadAttempts: env.DEFAULT_DOWNLOAD_LIMIT,
          isStoreAvailable: true,
        },
      });
    }

    return settings;
  }

  static async getPublicSettings() {
    const s = await this.getOrCreateSettings();
    return {
      storeName: s.storeName,
      storeDescription: s.storeDescription,
      whatsappNumber: s.whatsappNumber || env.STORE_WHATSAPP_NUMBER || '',
      defaultCurrency: s.defaultCurrency,
      supportedCurrencies: s.supportedCurrencies,
      supportInfo: s.supportInfo,
      isStoreAvailable: s.isStoreAvailable,
    };
  }

  static async updateSettings(data: UpdateStoreSettingsDto) {
    const existing = await this.getOrCreateSettings();

    return prisma.storeSettings.update({
      where: { id: existing.id },
      data: {
        ...(data.storeName !== undefined ? { storeName: data.storeName } : {}),
        ...(data.storeDescription !== undefined
          ? { storeDescription: data.storeDescription || null }
          : {}),
        ...(data.whatsappNumber !== undefined ? { whatsappNumber: data.whatsappNumber } : {}),
        ...(data.defaultCurrency !== undefined ? { defaultCurrency: data.defaultCurrency } : {}),
        ...(data.supportedCurrencies !== undefined
          ? { supportedCurrencies: data.supportedCurrencies }
          : {}),
        ...(data.storeEmail !== undefined ? { storeEmail: data.storeEmail || null } : {}),
        ...(data.supportInfo !== undefined ? { supportInfo: data.supportInfo || null } : {}),
        ...(data.orderNumberPrefix !== undefined
          ? { orderNumberPrefix: data.orderNumberPrefix }
          : {}),
        ...(data.downloadExpiryDays !== undefined
          ? { downloadExpiryDays: data.downloadExpiryDays }
          : {}),
        ...(data.maxDownloadAttempts !== undefined
          ? { maxDownloadAttempts: data.maxDownloadAttempts }
          : {}),
        ...(data.isStoreAvailable !== undefined
          ? { isStoreAvailable: data.isStoreAvailable }
          : {}),
      },
    });
  }
}
