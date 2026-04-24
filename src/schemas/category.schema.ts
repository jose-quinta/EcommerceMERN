import { z } from "zod";

export const CategoryCreateSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(100, "Name must be at most 100 characters"),
  description: z.string().max(500, "Description must be at most 500 characters").optional(),
});

export const CategoryUpdateSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(100, "Name must be at most 100 characters").optional(),
  description: z.string().max(500, "Description must be at most 500 characters").optional(),
});

export const CategoryIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type CategoryCreateInput = z.infer<typeof CategoryCreateSchema>;
export type CategoryUpdateInput = z.infer<typeof CategoryUpdateSchema>;
export type CategoryIdInput = z.infer<typeof CategoryIdSchema>;

export default CategoryCreateSchema;