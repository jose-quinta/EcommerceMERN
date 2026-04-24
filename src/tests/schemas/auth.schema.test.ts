import { describe, it, expect } from "vitest";
import {
  LoginSchema,
  RegisterSchema,
  RefreshTokenSchema,
  LogoutSchema,
} from "../../schemas/auth.schema";

describe("auth.schema", () => {
  describe("LoginSchema", () => {
    it("should validate valid login input", () => {
      const input = { username: "testuser", password: "password123" };
      const result = LoginSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty username", () => {
      const input = { username: "", password: "password123" };
      const result = LoginSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject empty password", () => {
      const input = { username: "testuser", password: "" };
      const result = LoginSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("RegisterSchema", () => {
    it("should validate valid registration input", () => {
      const input = {
        username: "testuser",
        password: "Password1",
        confirmPassword: "Password1",
      };
      const result = RegisterSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject short username", () => {
      const input = {
        username: "ab",
        password: "Password1",
        confirmPassword: "Password1",
      };
      const result = RegisterSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject password without uppercase", () => {
      const input = {
        username: "testuser",
        password: "password1",
        confirmPassword: "password1",
      };
      const result = RegisterSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    it("should reject mismatched passwords", () => {
      const input = {
        username: "testuser",
        password: "Password1",
        confirmPassword: "Password2",
      };
      const result = RegisterSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("RefreshTokenSchema", () => {
    it("should validate valid refresh token", () => {
      const input = { refreshToken: "valid.token.string" };
      const result = RefreshTokenSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty refresh token", () => {
      const input = { refreshToken: "" };
      const result = RefreshTokenSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("LogoutSchema", () => {
    it("should validate valid logout input", () => {
      const input = { refreshToken: "valid.token.string" };
      const result = LogoutSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    it("should reject empty refresh token", () => {
      const input = { refreshToken: "" };
      const result = LogoutSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });
});