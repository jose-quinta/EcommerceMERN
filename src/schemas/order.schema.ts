import { z } from "zod";

export const OrderCreateSchema = z.object({
  customerId: z.number().positive("Customer ID is required"),
  orderDate: z.string().datetime("Invalid date format").optional(),
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]),
  totalAmount: z.number().positive("Total amount must be a positive number"),
});

export const OrderUpdateSchema = z.object({
  orderDate: z.string().datetime("Invalid date format").optional(),
  status: z.enum(["pending", "processing", "shipped", "delivered", "cancelled"]).optional(),
  totalAmount: z.number().positive("Total amount must be a positive number").optional(),
});

export const OrderIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type OrderCreateInput = z.infer<typeof OrderCreateSchema>;
export type OrderUpdateInput = z.infer<typeof OrderUpdateSchema>;
export type OrderIdInput = z.infer<typeof OrderIdSchema>;

export default OrderCreateSchema;