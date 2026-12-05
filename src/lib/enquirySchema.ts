import { z } from "zod";
import { siteContent } from "@/data/content";

const validationCopy = siteContent.enquiry.form.validation;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, validationCopy.nameRequired)
    .max(120, validationCopy.nameRequired),
  company: z
    .string()
    .trim()
    .max(160)
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .trim()
    .email(validationCopy.emailInvalid)
    .max(200, validationCopy.emailInvalid),
  message: z
    .string()
    .trim()
    .max(2000, validationCopy.messageTooLong)
    .optional()
    .or(z.literal("")),
  website: z.string().optional().or(z.literal("")),
  sourcePage: z.string().trim().max(120).optional(),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;
