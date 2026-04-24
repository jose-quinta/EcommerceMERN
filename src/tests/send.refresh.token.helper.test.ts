import { describe, it, expect } from "vitest";
import { sendRefreshToken, clearRefreshToken } from "../helpers/send.refresh.token.helper";

describe("send.refresh.token.helper", () => {
  const mockResponse = () => {
    const res: any = {
      cookie: vi.fn(),
      clearCookie: vi.fn(),
    };
    return res;
  };

  describe("sendRefreshToken", () => {
    it("should set refresh token cookie", () => {
      const res = mockResponse();
      const token = "test-token";

      sendRefreshToken(res, token);

      expect(res.cookie).toHaveBeenCalledWith(
        "refreshToken",
        token,
        expect.objectContaining({
          httpOnly: true,
          maxAge: 7 * 24 * 60 * 60 * 1000,
        })
      );
    });
  });

  describe("clearRefreshToken", () => {
    it("should clear refresh token cookie", () => {
      const res = mockResponse();

      clearRefreshToken(res);

      expect(res.clearCookie).toHaveBeenCalledWith(
        "refreshToken",
        expect.objectContaining({
          httpOnly: true,
        })
      );
    });
  });
});