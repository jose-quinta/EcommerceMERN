import { z } from "zod";

export const SubCategoryCreateSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(100, "Name must be at most 100 characters"),
  description: z.string().max(500, "Description must be at most 500 characters").optional(),
  categoryId: z.number().positive("Category ID is required"),
});

export const SubCategoryUpdateSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(100, "Name must be at most 100 characters").optional(),
  description: z.string().max(500, "Description must be at most 500 characters").optional(),
  categoryId: z.number().positive("Category ID is required").optional(),
});

export const SubCategoryIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type SubCategoryCreateInput = z.infer<typeof SubCategoryCreateSchema>;
export type SubCategoryUpdateInput = z.infer<typeof SubCategoryUpdateSchema>;
export type SubCategoryIdInput = z.infer<typeof SubCategoryIdSchema>;

export default SubCategoryCreateSchema;