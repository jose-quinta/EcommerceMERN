import { describe, it, expect } from "vitest";
import {
  CustomerCreateSchema,
  CustomerUpdateSchema,
  CustomerIdSchema,
} from "../../schemas/customer.schema";

describe("customer.schema", () => {
  describe("CustomerCreateSchema", () => {
    it("should validate valid customer input", () => {
      const input = {
        userId: 1,
        name: "John",
        lastName: "Doe",
      };
      const result = CustomerCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with phone", () => {
      const input = {
        userId: 1,
        name: "John",
        lastName: "Doe",
        phone: "+1234567890",
      };
      const result = CustomerCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with dateBirth", () => {
      const input = {
        userId: 1,
        name: "John",
        lastName: "Doe",
        dateBirth: "1990-01-01T00:00:00Z",
      };
      const result = CustomerCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing name", () => {
      const input = {
        userId: 1,
        lastName: "Doe",
      };
      const result = CustomerCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject missing userId", () => {
      const input = {
        name: "John",
        lastName: "Doe",
      };
      const result = CustomerCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject invalid phone format", () => {
      const input = {
        userId: 1,
        name: "John",
        lastName: "Doe",
        phone: "invalid-phone",
      };
      const result = CustomerCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("CustomerUpdateSchema", () => {
    it("should validate partial update", () => {
      const input = { name: "Jane" };
      const result = CustomerUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty update", () => {
      const input = {};
      const result = CustomerUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty name", () => {
      const input = { name: "" };
      const result = CustomerUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject invalid phone", () => {
      const input = { phone: "invalid" };
      const result = CustomerUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("CustomerIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = CustomerIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = CustomerIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = CustomerIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});