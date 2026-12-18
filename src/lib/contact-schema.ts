import { z } from "zod";

/** A contact query: who to call back, and what about. Shared by the form and the server. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is too long."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=[6-9]\d{9}$)/, ""))
    .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a 10-digit mobile number.")),
  email: z.union([z.literal(""), z.email("Enter a valid email address.").max(160)]),
  service: z.string().trim().max(40),
  message: z.string().trim().min(5, "Tell us a little about the problem.").max(1000, "Please keep it under 1000 characters."),
  sourcePage: z.string().trim().max(60),
  /** Hidden field a person never fills in. */
  trap: z.string().max(200),
});

export type ContactInput = z.input<typeof contactSchema>;
