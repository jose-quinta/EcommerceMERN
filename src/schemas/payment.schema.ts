import { z } from "zod";

export const PaymentCreateSchema = z.object({
  orderId: z.number().positive("Order ID is required"),
  paymentDate: z.string().datetime("Invalid date format").optional(),
  paymentMethod: z.enum(["credit_card", "debit_card", "cash", "bank_transfer", "paypal"]),
  amount: z.number().positive("Amount must be a positive number"),
  status: z.enum(["pending", "completed", "failed", "refunded"]).default("pending"),
});

export const PaymentUpdateSchema = z.object({
  paymentDate: z.string().datetime("Invalid date format").optional(),
  paymentMethod: z.enum(["credit_card", "debit_card", "cash", "bank_transfer", "paypal"]).optional(),
  amount: z.number().positive("Amount must be a positive number").optional(),
  status: z.enum(["pending", "completed", "failed", "refunded"]).optional(),
});

export const PaymentIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type PaymentCreateInput = z.infer<typeof PaymentCreateSchema>;
export type PaymentUpdateInput = z.infer<typeof PaymentUpdateSchema>;
export type PaymentIdInput = z.infer<typeof PaymentIdSchema>;

export default PaymentCreateSchema;