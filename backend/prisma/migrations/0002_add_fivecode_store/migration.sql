-- CreateTable
CREATE TABLE `store_categories` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(150) NOT NULL,
    `slug` VARCHAR(180) NOT NULL,
    `description` TEXT NULL,
    `image` TEXT NULL,
    `parentId` VARCHAR(255) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `store_categories_slug_key`(`slug`),
    INDEX `store_categories_isActive_sortOrder_idx`(`isActive`, `sortOrder`),
    INDEX `store_categories_parentId_idx`(`parentId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_products` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(255) NOT NULL,
    `slug` VARCHAR(255) NOT NULL,
    `shortDescription` TEXT NOT NULL,
    `description` LONGTEXT NOT NULL,
    `categoryId` VARCHAR(255) NOT NULL,
    `tags` JSON NOT NULL,
    `productType` ENUM('FRONTEND_SOURCE', 'BACKEND_SOURCE', 'FULL_STACK', 'UI_TEMPLATE', 'SCRIPT', 'STARTER_KIT', 'GRADUATION_PROJECT', 'DIGITAL_DOCUMENT', 'OTHER', 'DIGITAL_ASSET', 'SOFTWARE_SYSTEM', 'SOURCE_CODE', 'VIDEO_TEMPLATE', 'GRAPHIC_ASSET', 'MOBILE_APPLICATION', 'SAAS_STARTER_KIT', 'DIGITAL_SERVICE', 'CUSTOM_SOFTWARE') NOT NULL DEFAULT 'FULL_STACK',
    `technologies` JSON NOT NULL,
    `programmingLanguage` VARCHAR(100) NULL,
    `framework` VARCHAR(100) NULL,
    `difficultyLevel` VARCHAR(50) NULL,
    `version` VARCHAR(50) NOT NULL DEFAULT '1.0.0',
    `thumbnail` TEXT NULL,
    `gallery` JSON NOT NULL,
    `demoUrl` TEXT NULL,
    `videoUrl` TEXT NULL,
    `currency` ENUM('EGP', 'USD') NOT NULL DEFAULT 'EGP',
    `originalPriceMinor` INTEGER NOT NULL,
    `salePriceMinor` INTEGER NULL,
    `discountPercent` INTEGER NOT NULL DEFAULT 0,
    `discountEndsAt` DATETIME(3) NULL,
    `features` JSON NOT NULL,
    `requirements` JSON NOT NULL,
    `includedFiles` JSON NOT NULL,
    `installGuide` LONGTEXT NULL,
    `documentation` LONGTEXT NULL,
    `changelog` JSON NULL,
    `faq` JSON NULL,
    `digitalFiles` JSON NOT NULL,
    `status` ENUM('DRAFT', 'PUBLISHED', 'ARCHIVED', 'OUT_OF_STOCK') NOT NULL DEFAULT 'DRAFT',
    `isFeatured` BOOLEAN NOT NULL DEFAULT false,
    `isBestSeller` BOOLEAN NOT NULL DEFAULT false,
    `isNewArrival` BOOLEAN NOT NULL DEFAULT false,
    `maxLicenses` INTEGER NULL,
    `deliveryType` ENUM('INSTANT_DOWNLOAD', 'LICENSE_ACTIVATION', 'INSTALLATION_SERVICE', 'MANUAL_DELIVERY', 'CUSTOM_QUOTE') NOT NULL DEFAULT 'INSTANT_DOWNLOAD',
    `supportedDeliveryTypes` JSON NULL,
    `licenseType` ENUM('SINGLE_USER', 'SINGLE_DEVICE', 'SINGLE_DOMAIN', 'MULTI_DEVICE', 'MULTI_DOMAIN', 'COMMERCIAL', 'DEVELOPER', 'UNLIMITED') NULL,
    `maxActivations` INTEGER NOT NULL DEFAULT 1,
    `licenseDurationDays` INTEGER NULL,
    `installationRequired` BOOLEAN NOT NULL DEFAULT false,
    `installationStatusDefault` ENUM('NOT_REQUIRED', 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'NOT_REQUIRED',
    `supportDurationDays` INTEGER NULL,
    `updatePolicy` ENUM('FREE_LIFETIME', 'FREE_FOR_DURATION', 'PAID_UPGRADE', 'NONE') NOT NULL DEFAULT 'FREE_LIFETIME',
    `documentationUrl` TEXT NULL,
    `productMetadata` JSON NULL,
    `salesCount` INTEGER NOT NULL DEFAULT 0,
    `seo` JSON NULL,
    `publishedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `store_products_slug_key`(`slug`),
    INDEX `store_products_status_publishedAt_idx`(`status`, `publishedAt`),
    INDEX `store_products_categoryId_status_idx`(`categoryId`, `status`),
    INDEX `store_products_isFeatured_status_idx`(`isFeatured`, `status`),
    INDEX `store_products_isBestSeller_status_idx`(`isBestSeller`, `status`),
    INDEX `store_products_currency_status_idx`(`currency`, `status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_orders` (
    `id` VARCHAR(191) NOT NULL,
    `orderNumber` VARCHAR(50) NOT NULL,
    `idempotencyKey` VARCHAR(120) NULL,
    `customerName` VARCHAR(255) NOT NULL,
    `customerEmail` VARCHAR(255) NOT NULL,
    `customerPhone` VARCHAR(50) NOT NULL,
    `customerCountry` VARCHAR(100) NOT NULL,
    `notes` TEXT NULL,
    `currency` ENUM('EGP', 'USD') NOT NULL DEFAULT 'EGP',
    `subtotalMinor` INTEGER NOT NULL,
    `discountMinor` INTEGER NOT NULL DEFAULT 0,
    `totalMinor` INTEGER NOT NULL,
    `couponCode` VARCHAR(50) NULL,
    `paymentMethod` ENUM('WHATSAPP', 'MANUAL_TRANSFER', 'PAYMOB', 'STRIPE', 'PAYPAL') NOT NULL DEFAULT 'WHATSAPP',
    `paymentStatus` ENUM('PENDING', 'UNDER_REVIEW', 'PAID', 'FAILED', 'REFUNDED') NOT NULL DEFAULT 'PENDING',
    `orderStatus` ENUM('PENDING', 'AWAITING_PAYMENT', 'PAYMENT_UNDER_REVIEW', 'PROCESSING', 'COMPLETED', 'CANCELLED', 'REFUNDED') NOT NULL DEFAULT 'AWAITING_PAYMENT',
    `accessTokenHash` VARCHAR(255) NOT NULL,
    `tokenCreatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `tokenExpiresAt` DATETIME(3) NULL,
    `tokenRevokedAt` DATETIME(3) NULL,
    `tokenLastUsedAt` DATETIME(3) NULL,
    `claimCodeHash` VARCHAR(255) NULL,
    `claimCodeExpiresAt` DATETIME(3) NULL,
    `claimCodeUsedAt` DATETIME(3) NULL,
    `internalNotes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `store_orders_orderNumber_key`(`orderNumber`),
    UNIQUE INDEX `store_orders_idempotencyKey_key`(`idempotencyKey`),
    INDEX `store_orders_customerEmail_idx`(`customerEmail`),
    INDEX `store_orders_paymentStatus_orderStatus_idx`(`paymentStatus`, `orderStatus`),
    INDEX `store_orders_createdAt_idx`(`createdAt`),
    INDEX `store_orders_claimCodeHash_idx`(`claimCodeHash`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_order_items` (
    `id` VARCHAR(191) NOT NULL,
    `orderId` VARCHAR(255) NOT NULL,
    `productId` VARCHAR(255) NULL,
    `productName` VARCHAR(255) NOT NULL,
    `productSlug` VARCHAR(255) NOT NULL,
    `productType` ENUM('FRONTEND_SOURCE', 'BACKEND_SOURCE', 'FULL_STACK', 'UI_TEMPLATE', 'SCRIPT', 'STARTER_KIT', 'GRADUATION_PROJECT', 'DIGITAL_DOCUMENT', 'OTHER', 'DIGITAL_ASSET', 'SOFTWARE_SYSTEM', 'SOURCE_CODE', 'VIDEO_TEMPLATE', 'GRAPHIC_ASSET', 'MOBILE_APPLICATION', 'SAAS_STARTER_KIT', 'DIGITAL_SERVICE', 'CUSTOM_SOFTWARE') NOT NULL,
    `thumbnail` TEXT NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `unitPriceMinor` INTEGER NOT NULL,
    `discountMinor` INTEGER NOT NULL DEFAULT 0,
    `totalMinor` INTEGER NOT NULL,
    `currency` ENUM('EGP', 'USD') NOT NULL,
    `snapshot` JSON NULL,
    `selectedDeliveryType` ENUM('INSTANT_DOWNLOAD', 'LICENSE_ACTIVATION', 'INSTALLATION_SERVICE', 'MANUAL_DELIVERY', 'CUSTOM_QUOTE') NULL,
    `installationStatus` ENUM('NOT_REQUIRED', 'PENDING', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'NOT_REQUIRED',
    `installationNotes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `store_order_items_orderId_idx`(`orderId`),
    INDEX `store_order_items_productId_idx`(`productId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_payments` (
    `id` VARCHAR(191) NOT NULL,
    `orderId` VARCHAR(255) NOT NULL,
    `method` ENUM('WHATSAPP', 'MANUAL_TRANSFER', 'PAYMOB', 'STRIPE', 'PAYPAL') NOT NULL DEFAULT 'WHATSAPP',
    `amountMinor` INTEGER NOT NULL,
    `currency` ENUM('EGP', 'USD') NOT NULL,
    `status` ENUM('PENDING', 'UNDER_REVIEW', 'PAID', 'FAILED', 'REFUNDED') NOT NULL DEFAULT 'PENDING',
    `reference` VARCHAR(255) NULL,
    `verifiedById` VARCHAR(255) NULL,
    `verifiedAt` DATETIME(3) NULL,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `store_payments_orderId_idx`(`orderId`),
    INDEX `store_payments_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `store_payments_verifiedById_idx`(`verifiedById`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_downloads` (
    `id` VARCHAR(191) NOT NULL,
    `orderId` VARCHAR(255) NOT NULL,
    `productId` VARCHAR(255) NOT NULL,
    `customerEmail` VARCHAR(255) NOT NULL,
    `files` JSON NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `downloadLimit` INTEGER NOT NULL DEFAULT 5,
    `downloadCount` INTEGER NOT NULL DEFAULT 0,
    `expiresAt` DATETIME(3) NULL,
    `lastDownloadAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `store_downloads_customerEmail_idx`(`customerEmail`),
    INDEX `store_downloads_isActive_expiresAt_idx`(`isActive`, `expiresAt`),
    UNIQUE INDEX `store_downloads_orderId_productId_key`(`orderId`, `productId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_order_activities` (
    `id` VARCHAR(191) NOT NULL,
    `orderId` VARCHAR(255) NOT NULL,
    `action` VARCHAR(100) NOT NULL,
    `fromStatus` VARCHAR(50) NULL,
    `toStatus` VARCHAR(50) NULL,
    `actorId` VARCHAR(255) NULL,
    `actorType` VARCHAR(30) NOT NULL DEFAULT 'SYSTEM',
    `metadata` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `store_order_activities_orderId_createdAt_idx`(`orderId`, `createdAt`),
    INDEX `store_order_activities_actorId_idx`(`actorId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_settings` (
    `id` VARCHAR(191) NOT NULL,
    `storeName` VARCHAR(150) NOT NULL DEFAULT 'FiveCode Store',
    `storeDescription` TEXT NULL,
    `whatsappNumber` VARCHAR(30) NOT NULL DEFAULT '',
    `defaultCurrency` ENUM('EGP', 'USD') NOT NULL DEFAULT 'EGP',
    `supportedCurrencies` JSON NOT NULL,
    `storeEmail` VARCHAR(255) NULL,
    `supportInfo` TEXT NULL,
    `orderNumberPrefix` VARCHAR(16) NOT NULL DEFAULT 'FC',
    `downloadExpiryDays` INTEGER NOT NULL DEFAULT 30,
    `maxDownloadAttempts` INTEGER NOT NULL DEFAULT 5,
    `isStoreAvailable` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_coupons` (
    `id` VARCHAR(191) NOT NULL,
    `code` VARCHAR(50) NOT NULL,
    `type` ENUM('PERCENTAGE', 'FIXED') NOT NULL DEFAULT 'PERCENTAGE',
    `value` INTEGER NOT NULL,
    `currency` ENUM('EGP', 'USD') NULL,
    `minOrderMinor` INTEGER NULL,
    `maxUses` INTEGER NULL,
    `usedCount` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `startsAt` DATETIME(3) NULL,
    `expiresAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `store_coupons_code_key`(`code`),
    INDEX `store_coupons_isActive_expiresAt_idx`(`isActive`, `expiresAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_analytics_events` (
    `id` VARCHAR(191) NOT NULL,
    `eventType` ENUM('PRODUCT_VIEW', 'ADD_TO_CART', 'CHECKOUT_STARTED', 'ORDER_CREATED', 'PAYMENT_CONFIRMED') NOT NULL,
    `productId` VARCHAR(255) NULL,
    `orderId` VARCHAR(255) NULL,
    `sessionId` VARCHAR(100) NOT NULL,
    `currency` ENUM('EGP', 'USD') NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `store_analytics_events_eventType_createdAt_idx`(`eventType`, `createdAt`),
    INDEX `store_analytics_events_productId_eventType_createdAt_idx`(`productId`, `eventType`, `createdAt`),
    INDEX `store_analytics_events_sessionId_eventType_idx`(`sessionId`, `eventType`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_software_licenses` (
    `id` VARCHAR(191) NOT NULL,
    `orderId` VARCHAR(255) NOT NULL,
    `orderItemId` VARCHAR(255) NOT NULL,
    `productId` VARCHAR(255) NOT NULL,
    `customerEmail` VARCHAR(255) NOT NULL,
    `customerReference` VARCHAR(255) NOT NULL,
    `licenseKeyHash` VARCHAR(255) NOT NULL,
    `licenseKeyLast4` VARCHAR(16) NOT NULL,
    `licenseType` ENUM('SINGLE_USER', 'SINGLE_DEVICE', 'SINGLE_DOMAIN', 'MULTI_DEVICE', 'MULTI_DOMAIN', 'COMMERCIAL', 'DEVELOPER', 'UNLIMITED') NOT NULL DEFAULT 'SINGLE_DOMAIN',
    `status` ENUM('ACTIVE', 'EXPIRED', 'REVOKED', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    `maxActivations` INTEGER NOT NULL DEFAULT 1,
    `currentActivations` INTEGER NOT NULL DEFAULT 0,
    `issuedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `startsAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `expiresAt` DATETIME(3) NULL,
    `revokedAt` DATETIME(3) NULL,
    `revokeReason` VARCHAR(500) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `store_software_licenses_orderItemId_key`(`orderItemId`),
    UNIQUE INDEX `store_software_licenses_licenseKeyHash_key`(`licenseKeyHash`),
    INDEX `store_software_licenses_orderId_idx`(`orderId`),
    INDEX `store_software_licenses_productId_status_idx`(`productId`, `status`),
    INDEX `store_software_licenses_customerEmail_idx`(`customerEmail`),
    INDEX `store_software_licenses_status_expiresAt_idx`(`status`, `expiresAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_software_license_activations` (
    `id` VARCHAR(191) NOT NULL,
    `licenseId` VARCHAR(255) NOT NULL,
    `activationIdentifierHash` VARCHAR(255) NOT NULL,
    `activationLabel` VARCHAR(100) NULL,
    `activationType` VARCHAR(30) NOT NULL DEFAULT 'DEVICE',
    `status` VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    `activatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `lastValidatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `deactivatedAt` DATETIME(3) NULL,

    INDEX `store_software_license_activations_licenseId_status_idx`(`licenseId`, `status`),
    UNIQUE INDEX `store_software_license_activations_licenseId_activationIdent_key`(`licenseId`, `activationIdentifierHash`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_product_versions` (
    `id` VARCHAR(191) NOT NULL,
    `productId` VARCHAR(255) NOT NULL,
    `version` VARCHAR(50) NOT NULL,
    `releaseDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `releaseNotes` TEXT NULL,
    `changelog` JSON NOT NULL,
    `files` JSON NOT NULL,
    `minimumRequirements` JSON NULL,
    `isPaidUpdate` BOOLEAN NOT NULL DEFAULT false,
    `isPublished` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `store_product_versions_productId_isPublished_releaseDate_idx`(`productId`, `isPublished`, `releaseDate`),
    UNIQUE INDEX `store_product_versions_productId_version_key`(`productId`, `version`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `store_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `quoteNumber` VARCHAR(50) NOT NULL,
    `productId` VARCHAR(255) NULL,
    `customerName` VARCHAR(255) NOT NULL,
    `customerEmail` VARCHAR(255) NOT NULL,
    `customerPhone` VARCHAR(50) NOT NULL,
    `customerCountry` VARCHAR(100) NOT NULL,
    `requirements` TEXT NOT NULL,
    `budgetRange` VARCHAR(100) NULL,
    `status` ENUM('PENDING', 'REVIEWED', 'QUOTED', 'ACCEPTED', 'REJECTED', 'CONVERTED') NOT NULL DEFAULT 'PENDING',
    `quotedAmountMinor` INTEGER NULL,
    `quotedCurrency` ENUM('EGP', 'USD') NULL,
    `adminNotes` TEXT NULL,
    `convertedOrderId` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `store_quote_requests_quoteNumber_key`(`quoteNumber`),
    INDEX `store_quote_requests_status_createdAt_idx`(`status`, `createdAt`),
    INDEX `store_quote_requests_customerEmail_idx`(`customerEmail`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `store_categories` ADD CONSTRAINT `store_categories_parentId_fkey` FOREIGN KEY (`parentId`) REFERENCES `store_categories`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_products` ADD CONSTRAINT `store_products_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `store_categories`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_order_items` ADD CONSTRAINT `store_order_items_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `store_orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_order_items` ADD CONSTRAINT `store_order_items_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `store_products`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_payments` ADD CONSTRAINT `store_payments_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `store_orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_payments` ADD CONSTRAINT `store_payments_verifiedById_fkey` FOREIGN KEY (`verifiedById`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_downloads` ADD CONSTRAINT `store_downloads_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `store_orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_downloads` ADD CONSTRAINT `store_downloads_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `store_products`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_order_activities` ADD CONSTRAINT `store_order_activities_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `store_orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_order_activities` ADD CONSTRAINT `store_order_activities_actorId_fkey` FOREIGN KEY (`actorId`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_software_licenses` ADD CONSTRAINT `store_software_licenses_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `store_orders`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_software_licenses` ADD CONSTRAINT `store_software_licenses_orderItemId_fkey` FOREIGN KEY (`orderItemId`) REFERENCES `store_order_items`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_software_licenses` ADD CONSTRAINT `store_software_licenses_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `store_products`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_software_license_activations` ADD CONSTRAINT `store_software_license_activations_licenseId_fkey` FOREIGN KEY (`licenseId`) REFERENCES `store_software_licenses`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_product_versions` ADD CONSTRAINT `store_product_versions_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `store_products`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `store_quote_requests` ADD CONSTRAINT `store_quote_requests_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `store_products`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

