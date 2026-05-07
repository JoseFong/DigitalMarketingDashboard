/*
  Warnings:

  - You are about to drop the column `campaignId` on the `Channel` table. All the data in the column will be lost.
  - Added the required column `campaignId` to the `Metric` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Channel" DROP CONSTRAINT "Channel_campaignId_fkey";

-- DropForeignKey
ALTER TABLE "Metric" DROP CONSTRAINT "Metric_channelId_fkey";

-- AlterTable
ALTER TABLE "Channel" DROP COLUMN "campaignId";

-- AlterTable
ALTER TABLE "Metric" ADD COLUMN     "campaignId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Metric" ADD CONSTRAINT "Metric_channelId_fkey" FOREIGN KEY ("channelId") REFERENCES "Channel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Metric" ADD CONSTRAINT "Metric_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign"("id") ON DELETE CASCADE ON UPDATE CASCADE;
