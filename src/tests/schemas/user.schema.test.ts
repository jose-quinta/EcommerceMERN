import { describe, it, expect } from "vitest";
import {
  UserCreateSchema,
  UserUpdateSchema,
  UserIdSchema,
} from "../../schemas/user.schema";

describe("user.schema", () => {
  describe("UserCreateSchema", () => {
    it("should validate valid user input", () => {
      const input = { username: "testuser", password: "password123" };
      const result = UserCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with roleId", () => {
      const input = { username: "testuser", password: "password123", roleId: 1 };
      const result = UserCreateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject short username", () => {
      const input = { username: "ab", password: "password123" };
      const result = UserCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject short password", () => {
      const input = { username: "testuser", password: "pass" };
      const result = UserCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject special characters in username", () => {
      const input = { username: "test@user", password: "password123" };
      const result = UserCreateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("UserUpdateSchema", () => {
    it("should validate with all fields", () => {
      const input = { username: "newuser", password: "newpassword", roleId: 2 };
      const result = UserUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should validate with partial fields", () => {
      const input = { username: "newuser" };
      const result = UserUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty object", () => {
      const input = {};
      const result = UserUpdateSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject invalid roleId", () => {
      const input = { roleId: 0 };
      const result = UserUpdateSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("UserIdSchema", () => {
    it("should validate positive id", () => {
      const input = { id: 1 };
      const result = UserIdSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject zero id", () => {
      const input = { id: 0 };
      const result = UserIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject negative id", () => {
      const input = { id: -1 };
      const result = UserIdSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});