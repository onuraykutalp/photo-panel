/*
  Warnings:

  - You are about to drop the column `closedAt` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `closedBy` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `closingBalance` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `date` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `initialBalance` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `isClosed` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `openedAt` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `openedBy` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `totalCard` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `totalCash` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `totalSales` on the `cashregister` table. All the data in the column will be lost.
  - You are about to drop the column `cashRegisterId` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `soldAt` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `soldBy` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `soldNotes` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `soldQuantity` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `totalPrice` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `unitPrice` on the `photo` table. All the data in the column will be lost.
  - You are about to drop the column `cashRegisterId` on the `printedphoto` table. All the data in the column will be lost.
  - You are about to drop the column `soldAt` on the `printedphoto` table. All the data in the column will be lost.
  - You are about to drop the column `soldBy` on the `printedphoto` table. All the data in the column will be lost.
  - You are about to drop the column `soldNotes` on the `printedphoto` table. All the data in the column will be lost.
  - You are about to drop the column `soldQuantity` on the `printedphoto` table. All the data in the column will be lost.
  - You are about to drop the column `totalPrice` on the `printedphoto` table. All the data in the column will be lost.
  - You are about to drop the column `unitPrice` on the `printedphoto` table. All the data in the column will be lost.
  - Added the required column `price` to the `CashRegister` table without a default value. This is not possible if the table is not empty.
  - Added the required column `soldBy` to the `CashRegister` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tableId` to the `CashRegister` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `cashregister` DROP FOREIGN KEY `CashRegister_closedBy_fkey`;

-- DropForeignKey
ALTER TABLE `cashregister` DROP FOREIGN KEY `CashRegister_openedBy_fkey`;

-- DropForeignKey
ALTER TABLE `photo` DROP FOREIGN KEY `Photo_cashRegisterId_fkey`;

-- DropForeignKey
ALTER TABLE `photo` DROP FOREIGN KEY `Photo_soldBy_fkey`;

-- DropForeignKey
ALTER TABLE `printedphoto` DROP FOREIGN KEY `PrintedPhoto_cashRegisterId_fkey`;

-- DropForeignKey
ALTER TABLE `printedphoto` DROP FOREIGN KEY `PrintedPhoto_soldBy_fkey`;

-- AlterTable
ALTER TABLE `cashregister` DROP COLUMN `closedAt`,
    DROP COLUMN `closedBy`,
    DROP COLUMN `closingBalance`,
    DROP COLUMN `date`,
    DROP COLUMN `initialBalance`,
    DROP COLUMN `isClosed`,
    DROP COLUMN `openedAt`,
    DROP COLUMN `openedBy`,
    DROP COLUMN `totalCard`,
    DROP COLUMN `totalCash`,
    DROP COLUMN `totalSales`,
    ADD COLUMN `isDayClosed` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `paymentType` ENUM('Cash', 'Credit') NOT NULL DEFAULT 'Cash',
    ADD COLUMN `price` DECIMAL(10, 2) NOT NULL,
    ADD COLUMN `registerDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `soldBy` INTEGER NOT NULL,
    ADD COLUMN `tableId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `photo` DROP COLUMN `cashRegisterId`,
    DROP COLUMN `soldAt`,
    DROP COLUMN `soldBy`,
    DROP COLUMN `soldNotes`,
    DROP COLUMN `soldQuantity`,
    DROP COLUMN `totalPrice`,
    DROP COLUMN `unitPrice`;

-- AlterTable
ALTER TABLE `printedphoto` DROP COLUMN `cashRegisterId`,
    DROP COLUMN `soldAt`,
    DROP COLUMN `soldBy`,
    DROP COLUMN `soldNotes`,
    DROP COLUMN `soldQuantity`,
    DROP COLUMN `totalPrice`,
    DROP COLUMN `unitPrice`;

-- CreateTable
CREATE TABLE `_CashRegisterToPhoto` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_CashRegisterToPhoto_AB_unique`(`A`, `B`),
    INDEX `_CashRegisterToPhoto_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `CashRegister` ADD CONSTRAINT `CashRegister_soldBy_fkey` FOREIGN KEY (`soldBy`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CashRegister` ADD CONSTRAINT `CashRegister_tableId_fkey` FOREIGN KEY (`tableId`) REFERENCES `Table`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_CashRegisterToPhoto` ADD CONSTRAINT `_CashRegisterToPhoto_A_fkey` FOREIGN KEY (`A`) REFERENCES `CashRegister`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_CashRegisterToPhoto` ADD CONSTRAINT `_CashRegisterToPhoto_B_fkey` FOREIGN KEY (`B`) REFERENCES `Photo`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
