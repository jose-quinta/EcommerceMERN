import { z } from "zod";

export const CartItemCreateSchema = z.object({
  cartId: z.number().positive("Cart ID is required"),
  productId: z.number().positive("Product ID is required"),
  quantity: z.number().int("Quantity must be an integer").positive("Quantity must be a positive number"),
});

export const CartItemUpdateSchema = z.object({
  quantity: z.number().int("Quantity must be an integer").positive("Quantity must be a positive number"),
});

export const CartItemIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type CartItemCreateInput = z.infer<typeof CartItemCreateSchema>;
export type CartItemUpdateInput = z.infer<typeof CartItemUpdateSchema>;
export type CartItemIdInput = z.infer<typeof CartItemIdSchema>;

export default CartItemCreateSchema;