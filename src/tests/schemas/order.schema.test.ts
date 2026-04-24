import { describe, it, expect } from "vitest";
import {
  OrderCreateSchema,
  OrderUpdateSchema,
  OrderIdSchema,
} from "../../schemas/order.schema";

describe("order.schema", () => {
  describe("OrderCreateSchema", () => {
    it("should validate valid order input", () => {
      const input = {
        customerId: 1,
        status: "pending",
        totalAmount: 100.00,
      };
      const result = OrderCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with orderDate", () => {
      const input = {
        customerId: 1,
        status: "processing",
        totalAmount: 50.00,
        orderDate: "2024-01-01T00:00:00Z",
      };
      const result = OrderCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing customerId", () => {
      const input = {
        status: "pending",
        totalAmount: 100.00,
      };
      const result = OrderCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject invalid status", () => {
      const input = {
        customerId: 1,
        status: "invalid",
        totalAmount: 100.00,
      };
      const result = OrderCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative totalAmount", () => {
      const input = {
        customerId: 1,
        status: "pending",
        totalAmount: -100.00,
      };
      const result = OrderCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("OrderUpdateSchema", () => {
    it("should validate with status update", () => {
      const input = { status: "shipped" };
      const result = OrderUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with amount update", () => {
      const input = { totalAmount: 150.00 };
      const result = OrderUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = OrderUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject invalid status", () => {
      const input = { status: "invalid" };
      const result = OrderUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("OrderIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = OrderIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = OrderIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = OrderIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});