import { describe, it, expect } from "vitest";
import {
  RoleCreateSchema,
  RoleUpdateSchema,
  RoleIdSchema,
} from "../../schemas/role.schema";

describe("role.schema", () => {
  describe("RoleCreateSchema", () => {
    it("should validate valid role input", () => {
      const input = { name: "admin" };
      const result = RoleCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty name", () => {
      const input = { name: "" };
      const result = RoleCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject name too long", () => {
      const input = { name: "a".repeat(51) };
      const result = RoleCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("RoleUpdateSchema", () => {
    it("should validate with name", () => {
      const input = { name: "moderator" };
      const result = RoleUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate empty object", () => {
      const input = {};
      const result = RoleUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });
  });

  describe("RoleIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = RoleIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = RoleIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = RoleIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});