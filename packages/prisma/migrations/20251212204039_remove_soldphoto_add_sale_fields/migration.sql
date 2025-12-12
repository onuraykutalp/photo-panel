/*
  Warnings:

  - You are about to drop the `soldphoto` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `soldphoto` DROP FOREIGN KEY `SoldPhoto_cashRegisterId_fkey`;

-- DropForeignKey
ALTER TABLE `soldphoto` DROP FOREIGN KEY `SoldPhoto_photoId_fkey`;

-- DropForeignKey
ALTER TABLE `soldphoto` DROP FOREIGN KEY `SoldPhoto_soldBy_fkey`;

-- DropForeignKey
ALTER TABLE `soldphoto` DROP FOREIGN KEY `SoldPhoto_tableId_fkey`;

-- AlterTable
ALTER TABLE `photo` ADD COLUMN `cashRegisterId` INTEGER NULL,
    ADD COLUMN `isSold` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `soldAt` DATETIME(3) NULL,
    ADD COLUMN `soldBy` INTEGER NULL,
    ADD COLUMN `soldNotes` TEXT NULL,
    ADD COLUMN `soldQuantity` INTEGER NULL DEFAULT 1,
    ADD COLUMN `totalPrice` DECIMAL(10, 2) NULL,
    ADD COLUMN `unitPrice` DECIMAL(10, 2) NULL;

-- AlterTable
ALTER TABLE `printedphoto` ADD COLUMN `cashRegisterId` INTEGER NULL,
    ADD COLUMN `isSold` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `soldAt` DATETIME(3) NULL,
    ADD COLUMN `soldBy` INTEGER NULL,
    ADD COLUMN `soldNotes` TEXT NULL,
    ADD COLUMN `soldQuantity` INTEGER NULL DEFAULT 1,
    ADD COLUMN `totalPrice` DECIMAL(10, 2) NULL,
    ADD COLUMN `unitPrice` DECIMAL(10, 2) NULL;

-- DropTable
DROP TABLE `soldphoto`;

-- AddForeignKey
ALTER TABLE `Photo` ADD CONSTRAINT `Photo_cashRegisterId_fkey` FOREIGN KEY (`cashRegisterId`) REFERENCES `CashRegister`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Photo` ADD CONSTRAINT `Photo_soldBy_fkey` FOREIGN KEY (`soldBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrintedPhoto` ADD CONSTRAINT `PrintedPhoto_cashRegisterId_fkey` FOREIGN KEY (`cashRegisterId`) REFERENCES `CashRegister`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PrintedPhoto` ADD CONSTRAINT `PrintedPhoto_soldBy_fkey` FOREIGN KEY (`soldBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
