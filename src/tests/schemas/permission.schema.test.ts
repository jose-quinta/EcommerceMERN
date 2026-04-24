import { describe, it, expect } from "vitest";
import {
  PermissionCreateSchema,
  PermissionUpdateSchema,
  PermissionIdSchema,
} from "../../schemas/permission.schema";

describe("permission.schema", () => {
  describe("PermissionCreateSchema", () => {
    it("should validate valid permission input", () => {
      const input = { name: "users.read" };
      const result = PermissionCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty name", () => {
      const input = { name: "" };
      const result = PermissionCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject name too long", () => {
      const input = { name: "a".repeat(51) };
      const result = PermissionCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("PermissionUpdateSchema", () => {
    it("should validate with name", () => {
      const input = { name: "users.write" };
      const result = PermissionUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = PermissionUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });
  });

  describe("PermissionIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = PermissionIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = PermissionIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = PermissionIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});