import { describe, it, expect } from "vitest";
import { CartCreateSchema, CartIdSchema } from "../../schemas/cart.schema";

describe("cart.schema", () => {
  describe("CartCreateSchema", () => {
    it("should validate valid cart input", () => {
      const input = { customerId: 1 };
      const result = CartCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing customerId", () => {
      const input = {};
      const result = CartCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject zero customerId", () => {
      const input = { customerId: 0 };
      const result = CartCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative customerId", () => {
      const input = { customerId: -1 };
      const result = CartCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("CartIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = CartIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = CartIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = CartIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});