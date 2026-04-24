import { describe, it, expect } from "vitest";
import {
  OrderItemCreateSchema,
  OrderItemUpdateSchema,
  OrderItemIdSchema,
} from "../../schemas/orderitem.schema";

describe("orderitem.schema", () => {
  describe("OrderItemCreateSchema", () => {
    it("should validate valid order item input", () => {
      const input = {
        orderId: 1,
        productId: 1,
        quantity: 2,
        price: 50.00,
      };
      const result = OrderItemCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing orderId", () => {
      const input = {
        productId: 1,
        quantity: 2,
        price: 50.00,
      };
      const result = OrderItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject missing productId", () => {
      const input = {
        orderId: 1,
        quantity: 2,
        price: 50.00,
      };
      const result = OrderItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject non-integer quantity", () => {
      const input = {
        orderId: 1,
        productId: 1,
        quantity: 1.5,
        price: 50.00,
      };
      const result = OrderItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject zero quantity", () => {
      const input = {
        orderId: 1,
        productId: 1,
        quantity: 0,
        price: 50.00,
      };
      const result = OrderItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative price", () => {
      const input = {
        orderId: 1,
        productId: 1,
        quantity: 2,
        price: -50.00,
      };
      const result = OrderItemCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("OrderItemUpdateSchema", () => {
    it("should validate with quantity", () => {
      const input = { quantity: 5 };
      const result = OrderItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with price", () => {
      const input = { price: 75.00 };
      const result = OrderItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = OrderItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject non-integer quantity", () => {
      const input = { quantity: 1.5 };
      const result = OrderItemUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("OrderItemIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = OrderItemIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = OrderItemIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = OrderItemIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});