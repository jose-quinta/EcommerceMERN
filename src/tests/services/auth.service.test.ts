import { describe, it, expect, vi, beforeEach } from "vitest";
import AuthService from "../../services/auth.service";
import jwt from "jsonwebtoken";
import { createAccessToken, createRefreshToken } from "../../helpers/create.token.helper";

vi.mock("../../models/auth/user.model", () => ({
  default: {
    findOne: vi.fn(),
    findByPk: vi.fn(),
  },
}));

vi.mock("../../models/auth/token.model", () => ({
  default: {
    create: vi.fn(),
    findOne: vi.fn(),
    update: vi.fn(),
  },
}));

vi.mock("../../helpers/create.token.helper", () => ({
  createAccessToken: vi.fn(() => "mock-access-token"),
  createRefreshToken: vi.fn(() => "mock-refresh-token"),
}));

describe("AuthService", () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    vi.clearAllMocks();
  });

  describe("login", () => {
    it("should return null for invalid credentials", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await authService.login("invalid", "password");

      expect(result).toBeNull();
    });
  });

  describe("refreshToken", () => {
    it("should return null for invalid token", async () => {
      const result = await authService.refreshToken("invalid-token");

      expect(result).toBeNull();
    });

    it("should return null for non-existent user", async () => {
      vi.spyOn(jwt, "verify").mockImplementation(() => ({ id: 999 } as any));

      const result = await authService.refreshToken("valid-token");

      expect(result).toBeNull();
    });
  });

  describe("logout", () => {
    it("should return false if token not found", async () => {
      const Token = await import("../../models/auth/token.model");
      (Token.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await authService.logout("some-token");

      expect(result).toBe(false);
    });
  });

  describe("revokeAllUserTokens", () => {
    it("should call Token.update", async () => {
      const Token = await import("../../models/auth/token.model");
      (Token.default.update as ReturnType<typeof vi.fn>).mockResolvedValue([1]);

      await authService.revokeAllUserTokens(1);

      expect(Token.default.update).toHaveBeenCalled();
    });
  });
});