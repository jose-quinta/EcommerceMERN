import { z } from "zod";

export const AddressCreateSchema = z.object({
  customerId: z.number().positive("Customer ID is required"),
  street: z.string().min(1, "Street is required").max(200, "Street must be at most 200 characters"),
  city: z.string().min(1, "City is required").max(100, "City must be at most 100 characters"),
  state: z.string().min(1, "State is required").max(100, "State must be at most 100 characters"),
  zipCode: z.string().min(1, "Zip code is required").max(20, "Zip code must be at most 20 characters"),
  country: z.string().min(1, "Country is required").max(100, "Country must be at most 100 characters"),
});

export const AddressUpdateSchema = z.object({
  street: z.string().min(1, "Street is required").max(200, "Street must be at most 200 characters").optional(),
  city: z.string().min(1, "City is required").max(100, "City must be at most 100 characters").optional(),
  state: z.string().min(1, "State is required").max(100, "State must be at most 100 characters").optional(),
  zipCode: z.string().min(1, "Zip code is required").max(20, "Zip code must be at most 20 characters").optional(),
  country: z.string().min(1, "Country is required").max(100, "Country must be at most 100 characters").optional(),
});

export const AddressIdSchema = z.object({
  id: z.number().positive("ID must be a positive number"),
});

export type AddressCreateInput = z.infer<typeof AddressCreateSchema>;
export type AddressUpdateInput = z.infer<typeof AddressUpdateSchema>;
export type AddressIdInput = z.infer<typeof AddressIdSchema>;

export default AddressCreateSchema;