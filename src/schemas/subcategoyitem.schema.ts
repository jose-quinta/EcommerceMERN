import { z } from "zod";

export const SubCategoryItemSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name must be at most 100 characters"),
  description: z.string().max(500, "Description must be at most 500 characters").optional(),
  price: z.number().positive("Price must be a positive number"),
  stock: z.number().int("Stock must be an integer").min(0, "Stock cannot be negative"),
  imageUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  sku: z.string().max(50, "SKU must be at most 50 characters").optional(),
  status: z.enum(["active", "inactive", "draft"]),
  subCategoryId: z.number().positive("SubCategory ID is required"),
});

export const SubCategoryItemUpdateSchema = SubCategoryItemSchema.partial().extend({
  name: z.string().min(1, "Name is required").max(100, "Name must be at most 100 characters").optional(),
  subCategoryId: z.number().positive("SubCategory ID is required").optional(),
});

export const SubCategoryItemIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type SubCategoryItemInput = z.infer<typeof SubCategoryItemSchema>;
export type SubCategoryItemUpdateInput = z.infer<typeof SubCategoryItemUpdateSchema>;
export type SubCategoryItemIdInput = z.infer<typeof SubCategoryItemIdSchema>;

export default SubCategoryItemSchema;