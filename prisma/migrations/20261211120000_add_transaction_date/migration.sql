-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- Existing transactions keep the moment they were created as their date
UPDATE "Transaction" SET "date" = "createdAt";

-- CreateIndex
CREATE INDEX "Transaction_userId_date_idx" ON "Transaction"("userId", "date");
