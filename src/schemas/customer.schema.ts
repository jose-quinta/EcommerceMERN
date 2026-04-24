import { z } from "zod";

export const CustomerCreateSchema = z.object({
  userId: z.number().positive("User ID is required"),
  name: z.string().min(1, "Name is required").max(100, "Name must be at most 100 characters"),
  lastName: z.string().min(1, "Last name is required").max(100, "Last name must be at most 100 characters"),
  phone: z.string().regex(/^\+?[\d\s-()]+$/, "Invalid phone number format").optional(),
  dateBirth: z.string().datetime("Invalid date format").optional().or(z.literal("")),
});

export const CustomerUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name must be at most 100 characters").optional(),
  lastName: z.string().min(1, "Last name is required").max(100, "Last name must be at most 100 characters").optional(),
  phone: z.string().regex(/^\+?[\d\s-()]+$/, "Invalid phone number format").optional(),
  dateBirth: z.string().datetime("Invalid date format").optional().or(z.literal("")),
});

export const CustomerIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type CustomerCreateInput = z.infer<typeof CustomerCreateSchema>;
export type CustomerUpdateInput = z.infer<typeof CustomerUpdateSchema>;
export type CustomerIdInput = z.infer<typeof CustomerIdSchema>;

export default CustomerCreateSchema;