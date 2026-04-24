import { describe, it, expect } from "vitest";
import {
  createAccessToken,
  createRefreshToken,
  parseExpiration,
  type TokenPayload
} from "../helpers/create.token.helper";

describe("create.token.helper", () => {
  const mockPayload: TokenPayload = {
    id: 1,
    username: "testuser",
    role: "admin",
    tokenVersion: 1,
  };

  describe("parseExpiration", () => {
    it("should parse seconds", () => {
      expect(parseExpiration("60s")).toBe(60);
    });

    it("should parse minutes", () => {
      expect(parseExpiration("15m")).toBe(900);
    });

    it("should parse hours", () => {
      expect(parseExpiration("2h")).toBe(7200);
    });

    it("should parse days", () => {
      expect(parseExpiration("7d")).toBe(604800);
    });
  });

  describe("createAccessToken", () => {
    it("should create a valid access token", () => {
      const token = createAccessToken(mockPayload);
      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
      expect(token.split(".")).toHaveLength(3);
    });
  });

  describe("createRefreshToken", () => {
    it("should create a valid refresh token", () => {
      const token = createRefreshToken(mockPayload);
      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
      expect(token.split(".")).toHaveLength(3);
    });
  });
});