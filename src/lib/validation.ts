import { z } from "zod";

export const supporterSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please share your name.")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(32, "Phone number is too long.")
    .regex(/^[+\d\s\-()]+$/, "Please use digits, spaces, +, or dashes only."),
  place: z
    .string()
    .trim()
    .min(2, "Please share your district or city.")
    .max(120, "District or city is too long."),
  intent: z.enum(["member", "volunteer", "meal", "help", "drop_01"]),
});

export type SupporterInput = z.infer<typeof supporterSchema>;
