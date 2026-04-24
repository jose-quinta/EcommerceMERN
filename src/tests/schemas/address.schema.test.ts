import { describe, it, expect } from "vitest";
import {
  AddressCreateSchema,
  AddressUpdateSchema,
  AddressIdSchema,
} from "../../schemas/address.schema";

describe("address.schema", () => {
  describe("AddressCreateSchema", () => {
    it("should validate valid address input", () => {
      const input = {
        customerId: 1,
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
      };
      const result = AddressCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing customerId", () => {
      const input = {
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
      };
      const result = AddressCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject missing street", () => {
      const input = {
        customerId: 1,
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
      };
      const result = AddressCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject street too long", () => {
      const input = {
        customerId: 1,
        street: "a".repeat(201),
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
      };
      const result = AddressCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject city too long", () => {
      const input = {
        customerId: 1,
        street: "123 Main St",
        city: "a".repeat(101),
        state: "NY",
        zipCode: "10001",
        country: "USA",
      };
      const result = AddressCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("AddressUpdateSchema", () => {
    it("should validate with partial fields", () => {
      const input = { street: "456 New St" };
      const result = AddressUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = AddressUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });
  });

  describe("AddressIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = AddressIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = AddressIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = AddressIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});