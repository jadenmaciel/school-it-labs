import { z } from "zod"

/**
 * Contact form schema for client-side validation
 */
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .trim(),
  email: z
    .string()
    .min(1, { message: "Email is required" })
    .email({ message: "Please enter a valid email address" })
    .trim(),
  phone: z
    .string()
    .optional()
    .refine((val) => !val || val.length >= 10, {
      message: "Phone number must be at least 10 characters",
    }),
  message: z
    .string()
    .min(1, { message: "Message is required" })
    .min(10, { message: "Message must be at least 10 characters" })
    .trim(),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>


