import { describe, it, expect } from "vitest";
import {
  PaymentCreateSchema,
  PaymentUpdateSchema,
  PaymentIdSchema,
} from "../../schemas/payment.schema";

describe("payment.schema", () => {
  describe("PaymentCreateSchema", () => {
    it("should validate valid payment input", () => {
      const input = {
        orderId: 1,
        paymentMethod: "credit_card",
        amount: 100.00,
      };
      const result = PaymentCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with paymentDate", () => {
      const input = {
        orderId: 1,
        paymentMethod: "paypal",
        amount: 50.00,
        paymentDate: "2024-01-01T00:00:00Z",
      };
      const result = PaymentCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing orderId", () => {
      const input = {
        paymentMethod: "credit_card",
        amount: 100.00,
      };
      const result = PaymentCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject invalid paymentMethod", () => {
      const input = {
        orderId: 1,
        paymentMethod: "crypto",
        amount: 100.00,
      };
      const result = PaymentCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative amount", () => {
      const input = {
        orderId: 1,
        paymentMethod: "credit_card",
        amount: -100.00,
      };
      const result = PaymentCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should have default status pending", () => {
      const input = {
        orderId: 1,
        paymentMethod: "cash",
        amount: 50.00,
      };
      const result = PaymentCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.status).toBe("pending");
      }
    });
  });

  describe("PaymentUpdateSchema", () => {
    it("should validate with status update", () => {
      const input = { status: "completed" };
      const result = PaymentUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with paymentMethod update", () => {
      const input = { paymentMethod: "bank_transfer" };
      const result = PaymentUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = PaymentUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject invalid status", () => {
      const input = { status: "invalid" };
      const result = PaymentUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("PaymentIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = PaymentIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = PaymentIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = PaymentIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});