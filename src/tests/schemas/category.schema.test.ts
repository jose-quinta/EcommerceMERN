import { describe, it, expect } from "vitest";
import {
  CategoryCreateSchema,
  CategoryUpdateSchema,
  CategoryIdSchema,
} from "../../schemas/category.schema";

describe("category.schema", () => {
  describe("CategoryCreateSchema", () => {
    it("should validate valid category input", () => {
      const input = { name: "Electronics" };
      const result = CategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with description", () => {
      const input = { name: "Electronics", description: "Electronic products" };
      const result = CategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject short name", () => {
      const input = { name: "ab" };
      const result = CategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject name too long", () => {
      const input = { name: "a".repeat(101) };
      const result = CategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject description too long", () => {
      const input = { name: "Electronics", description: "a".repeat(501) };
      const result = CategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("CategoryUpdateSchema", () => {
    it("should validate with name", () => {
      const input = { name: "Computers" };
      const result = CategoryUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = CategoryUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });
  });

  describe("CategoryIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = CategoryIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = CategoryIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = CategoryIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});