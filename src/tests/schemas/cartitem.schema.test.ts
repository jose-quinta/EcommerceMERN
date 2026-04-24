import { describe, it, expect } from "vitest";
import {
  CartItemCreateSchema,
  CartItemUpdateSchema,
  CartItemIdSchema,
} from "../../schemas/cartitem.schema";

describe("cartitem.schema", () => {
  describe("CartItemCreateSchema", () => {
    it("should validate valid cart item input", () => {
      const input = { cartId: 1, productId: 1, quantity: 2 };
      const result = CartItemCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing cartId", () => {
      const input = { productId: 1, quantity: 2 };
      const result = CartItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject missing productId", () => {
      const input = { cartId: 1, quantity: 2 };
      const result = CartItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject non-integer quantity", () => {
      const input = { cartId: 1, productId: 1, quantity: 1.5 };
      const result = CartItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject zero quantity", () => {
      const input = { cartId: 1, productId: 1, quantity: 0 };
      const result = CartItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative quantity", () => {
      const input = { cartId: 1, productId: 1, quantity: -1 };
      const result = CartItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("CartItemUpdateSchema", () => {
    it("should validate with quantity", () => {
      const input = { quantity: 5 };
      const result = CartItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject non-integer quantity", () => {
      const input = { quantity: 1.5 };
      const result = CartItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject zero quantity", () => {
      const input = { quantity: 0 };
      const result = CartItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("CartItemIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = CartItemIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = CartItemIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = CartItemIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});