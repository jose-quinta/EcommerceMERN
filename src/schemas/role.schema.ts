import { z } from "zod";

export const RoleCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name must be at most 50 characters"),
});

export const RoleUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name must be at most 50 characters").optional(),
});

export const RoleIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type RoleCreateInput = z.infer<typeof RoleCreateSchema>;
export type RoleUpdateInput = z.infer<typeof RoleUpdateSchema>;
export type RoleIdInput = z.infer<typeof RoleIdSchema>;

export default RoleCreateSchema;