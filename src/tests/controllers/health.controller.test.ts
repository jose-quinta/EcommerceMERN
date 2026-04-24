import { describe, it, expect, vi, beforeEach } from "vitest";
import { healthCheck, readiness } from "../../controllers/health.controller";
import type { Response } from "express";

const mockResponse = () => {
  const res: Partial<Response> = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  };
  return res as Response;
};

vi.mock("../../data/index", () => ({
  default: {
    sequelize: {
      authenticate: vi.fn(),
      options: { dialect: "mysql" },
    },
  },
}));

describe("HealthController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("healthCheck", () => {
    it("should return healthy status when database is connected", async () => {
      const req = {} as any;
      const res = mockResponse();
      const data = await import("../../data/index");

      (data.default.sequelize.authenticate as ReturnType<typeof vi.fn>).mockResolvedValue(undefined);

      await healthCheck(req, res as Response);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: "healthy",
          database: expect.objectContaining({ status: "connected" }),
        })
      );
    });

    it("should return unhealthy status when database fails", async () => {
      const req = {} as any;
      const res = mockResponse();
      const data = await import("../../data/index");

      (data.default.sequelize.authenticate as ReturnType<typeof vi.fn>).mockRejectedValue(new Error());

      await healthCheck(req, res as Response);

      expect(res.status).toHaveBeenCalledWith(503);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: "unhealthy",
          database: expect.objectContaining({ status: "disconnected" }),
        })
      );
    });
  });

  describe("readiness", () => {
    it("should return ready when database is connected", async () => {
      const req = {} as any;
      const res = mockResponse();
      const data = await import("../../data/index");

      (data.default.sequelize.authenticate as ReturnType<typeof vi.fn>).mockResolvedValue(undefined);

      await readiness(req, res as Response);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ status: "ready" });
    });

    it("should return not ready when database fails", async () => {
      const req = {} as any;
      const res = mockResponse();
      const data = await import("../../data/index");

      (data.default.sequelize.authenticate as ReturnType<typeof vi.fn>).mockRejectedValue(new Error());

      await readiness(req, res as Response);

      expect(res.status).toHaveBeenCalledWith(503);
      expect(res.json).toHaveBeenCalledWith({ status: "not ready" });
    });
  });
});