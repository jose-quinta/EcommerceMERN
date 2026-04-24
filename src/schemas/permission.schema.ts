import { z } from "zod";

export const PermissionCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name must be at most 50 characters"),
});

export const PermissionUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name must be at most 50 characters").optional(),
});

export const PermissionIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type PermissionCreateInput = z.infer<typeof PermissionCreateSchema>;
export type PermissionUpdateInput = z.infer<typeof PermissionUpdateSchema>;
export type PermissionIdInput = z.infer<typeof PermissionIdSchema>;

export default PermissionCreateSchema;