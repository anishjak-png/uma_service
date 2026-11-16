import type { NotificationEventType } from "@prisma/client";

/** Initial template bodies stored in DB on first admin load — editable from Admin Settings. */
export const DEFAULT_TEMPLATE_BODIES: Record<NotificationEventType, string> = {
  JOB_CREATED: `Dear {{customer_name}},

Your product has been received by UMA SERVICE.

Job Card Number : {{job_number}}

Product :
{{product_name}}

Complaint :
{{complaint}}

Track your service request here:

{{tracking_link}}

Thank you.`,

  JOB_READY: `Dear {{customer_name}},

Your product is ready for delivery.

Job Card Number : {{job_number}}

Service Charges : {{service_amount}}

Please collect your product from UMA Traders.

Thank you.`,

  JOB_RETURN: `Dear {{customer_name}},

We regret to inform you that your product could not be repaired / serviced.

Job Card Number : {{job_number}}

Kindly collect your product from UMA Traders.

Thank you.`,

  JOB_DELIVERED: `Dear {{customer_name}},

Your {{product_name}} has been delivered.

Job Card Number : {{job_number}}

Thank you for choosing UMA TRADERS - SERVICE. Please share your experience on Google: {{review_link}}

We appreciate your support.`,
};

export const TEMPLATE_VARIABLE_HINTS = [
  "{{customer_name}}",
  "{{job_number}}",
  "{{product_name}}",
  "{{complaint}}",
  "{{service_amount}}",
  "{{tracking_link}}",
  "{{review_link}}",
] as const;
