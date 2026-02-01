import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters long")
    .max(50, "Name is too long"),
  phoneNumber: z.string().regex(/^\d{8,15}$/, "Invalid phone number"),
});

export const verifySchema = z.object({
  phoneNumber: z.string().regex(/^\d{8,15}$/, "Invalid phone number"),
  code: z.string().regex(/^\d{6}$/, "Invalid verification code"),
});
