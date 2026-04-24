import { z } from "zod";

export const OrderItemCreateSchema = z.object({
  orderId: z.number().positive("Order ID is required"),
  productId: z.number().positive("Product ID is required"),
  quantity: z.number().int("Quantity must be an integer").positive("Quantity must be a positive number"),
  price: z.number().positive("Price must be a positive number"),
});

export const OrderItemUpdateSchema = z.object({
  quantity: z.number().int("Quantity must be an integer").positive("Quantity must be a positive number").optional(),
  price: z.number().positive("Price must be a positive number").optional(),
});

export const OrderItemIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type OrderItemCreateInput = z.infer<typeof OrderItemCreateSchema>;
export type OrderItemUpdateInput = z.infer<typeof OrderItemUpdateSchema>;
export type OrderItemIdInput = z.infer<typeof OrderItemIdSchema>;

export default OrderItemCreateSchema;