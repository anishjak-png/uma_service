-- Additive only. Safe to run once in the Supabase SQL editor.
-- Do not use prisma db push.

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_enum e
    JOIN pg_type t ON e.enumtypid = t.oid
    WHERE t.typname = 'NotificationEventType'
      AND e.enumlabel = 'JOB_DELIVERED'
  ) THEN
    ALTER TYPE "NotificationEventType" ADD VALUE 'JOB_DELIVERED';
  END IF;
END $$;

ALTER TABLE "NotificationSettings"
  ADD COLUMN IF NOT EXISTS "jobDeliveredEnabled" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "NotificationSettings"
  ADD COLUMN IF NOT EXISTS "googleReviewUrl" TEXT;

UPDATE "NotificationSettings"
SET "googleReviewUrl" = 'https://g.page/r/CaQDcAJaj-R5EBM/review'
WHERE "googleReviewUrl" IS NULL OR btrim("googleReviewUrl") = '';
