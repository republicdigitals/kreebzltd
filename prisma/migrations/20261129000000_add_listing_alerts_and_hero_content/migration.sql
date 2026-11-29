-- CreateTable
CREATE TABLE "ListingAlert" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "interest" TEXT NOT NULL DEFAULT 'everything',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ListingAlert_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ListingAlert_email_interest_key" ON "ListingAlert"("email", "interest");

-- AlterTable
ALTER TABLE "AgencySettings" ADD COLUMN "heroEyebrow" TEXT NOT NULL DEFAULT '';
ALTER TABLE "AgencySettings" ADD COLUMN "heroTitle" TEXT NOT NULL DEFAULT '';
ALTER TABLE "AgencySettings" ADD COLUMN "heroSubtitle" TEXT NOT NULL DEFAULT '';
