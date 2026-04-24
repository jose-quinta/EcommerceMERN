import { describe, it, expect } from "vitest";
import {
  SubCategoryCreateSchema,
  SubCategoryUpdateSchema,
  SubCategoryIdSchema,
} from "../../schemas/subcategory.schema";

describe("subcategory.schema", () => {
  describe("SubCategoryCreateSchema", () => {
    it("should validate valid subcategory input", () => {
      const input = { name: "Smartphones", categoryId: 1 };
      const result = SubCategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with description", () => {
      const input = { name: "Smartphones", description: "Mobile phones", categoryId: 1 };
      const result = SubCategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject missing categoryId", () => {
      const input = { name: "Smartphones" };
      const result = SubCategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject short name", () => {
      const input = { name: "ab", categoryId: 1 };
      const result = SubCategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject name too long", () => {
      const input = { name: "a".repeat(101), categoryId: 1 };
      const result = SubCategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject description too long", () => {
      const input = { name: "Phones", description: "a".repeat(501), categoryId: 1 };
      const result = SubCategoryCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("SubCategoryUpdateSchema", () => {
    it("should validate with name", () => {
      const input = { name: "New Phones" };
      const result = SubCategoryUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = SubCategoryUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject short name", () => {
      const input = { name: "ab" };
      const result = SubCategoryUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("SubCategoryIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = SubCategoryIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = SubCategoryIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = SubCategoryIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});