import { z } from "zod";

export const CartCreateSchema = z.object({
  customerId: z.number().positive("Customer ID is required"),
});

export const CartIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type CartCreateInput = z.infer<typeof CartCreateSchema>;
export type CartIdInput = z.infer<typeof CartIdSchema>;

export default CartCreateSchema;