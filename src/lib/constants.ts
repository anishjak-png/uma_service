export const APP_NAME = "UMA SERVICE";
export const SHOP_NAME = process.env.NEXT_PUBLIC_SHOP_NAME ?? "Uma Traders";
export const SHOP_PHONE = process.env.NEXT_PUBLIC_SHOP_PHONE ?? "";

/** Public base URL for tracking links, receipts, etc. */
function resolveAppUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) {
    const host = production.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return `https://${host}`;
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    return `https://${vercel.replace(/\/$/, "")}`;
  }

  return "http://localhost:3000";
}

export const APP_URL = resolveAppUrl();

/** Resolve at call time so server notifications use current env (not a stale build). */
export function getAppUrl(): string {
  return resolveAppUrl();
}

export const GOOGLE_REVIEW_URL = "https://g.page/r/CaQDcAJaj-R5EBM/review";

export const MAX_PRODUCT_PHOTOS = 3;
export const MAX_WARRANTY_CARD_PHOTOS = 2;
/** Product and warranty-card photos are removed this many days after delivery. */
export const PHOTO_RETENTION_DAYS = 7;

export const JOB_STATUSES = [
  "Pending",
  "WaitingForCustomerApproval",
  "Outsourced",
  "WarrantyPending",
  "WarrantyWithCompany",
  "Ready",
  "Return",
  "Delivered",
] as const;

export type JobStatusValue = (typeof JOB_STATUSES)[number];

export const STATUS_LABELS: Record<string, string> = {
  Pending: "Pending",
  WaitingForCustomerApproval: "Waiting for Customer Approval",
  Outsourced: "Outsourced",
  WarrantyPending: "Warranty (at store)",
  WarrantyWithCompany: "Warranty (with company)",
  Ready: "Ready",
  Return: "Return",
  Delivered: "Delivered",
  Deleted: "Deleted",
};

export const WARRANTY_STATUSES = [
  "WarrantyPending",
  "WarrantyWithCompany",
] as const;

export const ACTIVE_STATUSES = [
  "Pending",
  "WaitingForCustomerApproval",
  "Outsourced",
  "WarrantyPending",
  "WarrantyWithCompany",
  "Ready",
  "Return",
] as const;

export type StaffRole = "reception" | "technician" | "admin";

function isWarrantyStatus(status: string): boolean {
  return (
    status === "WarrantyPending" || status === "WarrantyWithCompany"
  );
}

/** Flexible status selection — no strict sequential flow. */
export function getSelectableStatuses(
  current: JobStatusValue | string,
  role: StaffRole,
  opts?: { isWarranty?: boolean }
): JobStatusValue[] {
  if (current === "Deleted") return [];

  if (current === "Delivered") {
    if (role !== "admin") return [];
    return [...ACTIVE_STATUSES];
  }

  if (isWarrantyStatus(current)) {
    if (role === "technician") {
      return ["Ready", "Return"];
    }
    if (current === "WarrantyPending") {
      return ["WarrantyWithCompany", "Ready", "Return"];
    }
    return ["WarrantyPending", "Ready", "Return"];
  }

  if (current === "Outsourced") {
    const outsourcedOptions: JobStatusValue[] =
      role === "admin"
        ? ["Ready", "Return", "Pending", "WaitingForCustomerApproval"]
        : ["Ready", "Return"];
    if (!opts?.isWarranty) {
      return [...outsourcedOptions, "WarrantyPending"];
    }
    return outsourcedOptions;
  }

  const options = JOB_STATUSES.filter(
    (s) =>
      s !== current &&
      s !== "Delivered" &&
      !isWarrantyStatus(s)
  );

  if (!opts?.isWarranty) {
    return [...options, "WarrantyPending"];
  }

  return options;
}

export function isDeliveredTerminal(status: string): boolean {
  return status === "Delivered";
}
