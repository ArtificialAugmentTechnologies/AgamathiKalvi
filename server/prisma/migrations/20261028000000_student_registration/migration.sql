-- AlterTable
ALTER TABLE "StudentProfile" ADD COLUMN     "cutoff" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "Lead" ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "Career" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "Scholarship" ADD COLUMN     "translations" JSONB;

-- AlterTable
ALTER TABLE "BlogPost" ADD COLUMN     "translations" JSONB;

-- CreateIndex
CREATE INDEX "Lead_userId_idx" ON "Lead"("userId");

-- AddForeignKey
ALTER TABLE "Lead" ADD CONSTRAINT "Lead_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
