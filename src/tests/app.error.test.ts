import { describe, it, expect } from "vitest";
import AppError from "../errors/app.error";

describe("app.error", () => {
  describe("constructor", () => {
    it("should create error with default values", () => {
      const error = new AppError("Test error");
      expect(error.message).toBe("Test error");
      expect(error.statusCode).toBe(500);
      expect(error.errorCode).toBe("INTERNAL_SERVER_ERROR");
    });

    it("should create error with custom status code", () => {
      const error = new AppError("Not found", 404);
      expect(error.statusCode).toBe(404);
      expect(error.errorCode).toBe("NOT_FOUND");
    });

    it("should create error with custom error code", () => {
      const error = new AppError("Error", 400, { errorCode: "CUSTOM_CODE" });
      expect(error.errorCode).toBe("CUSTOM_CODE");
    });

    it("should include metadata", () => {
      const error = new AppError("Error", 400, { metadata: { field: "value" } });
      expect(error.metadata).toEqual({ field: "value" });
    });
  });

  describe("static methods", () => {
    describe("badRequest", () => {
      it("should create 400 error", () => {
        const error = AppError.badRequest("Bad request");
        expect(error.statusCode).toBe(400);
        expect(error.message).toBe("Bad request");
      });
    });

    describe("unauthorized", () => {
      it("should create 401 error", () => {
        const error = AppError.unauthorized();
        expect(error.statusCode).toBe(401);
        expect(error.message).toBe("Unauthorized");
      });
    });

    describe("forbidden", () => {
      it("should create 403 error", () => {
        const error = AppError.forbidden();
        expect(error.statusCode).toBe(403);
        expect(error.message).toBe("Forbidden");
      });
    });

    describe("notFound", () => {
      it("should create 404 error with resource name", () => {
        const error = AppError.notFound("User");
        expect(error.statusCode).toBe(404);
        expect(error.message).toBe("User not found");
      });
    });

    describe("conflict", () => {
      it("should create 409 error", () => {
        const error = AppError.conflict("Conflict");
        expect(error.statusCode).toBe(409);
      });
    });

    describe("validationError", () => {
      it("should create 422 error with metadata", () => {
        const error = AppError.validationError("Invalid", { field: "name" });
        expect(error.statusCode).toBe(422);
        expect(error.metadata).toEqual({ field: "name" });
      });
    });

    describe("tooManyRequests", () => {
      it("should create 429 error", () => {
        const error = AppError.tooManyRequests();
        expect(error.statusCode).toBe(429);
      });
    });

    describe("serviceUnavailable", () => {
      it("should create 503 error", () => {
        const error = AppError.serviceUnavailable();
        expect(error.statusCode).toBe(503);
      });
    });

    describe("internalError", () => {
      it("should create 500 error", () => {
        const error = AppError.internalError();
        expect(error.statusCode).toBe(500);
      });
    });
  });

  describe("toJSON", () => {
    it("should return JSON representation", () => {
      const error = AppError.notFound("User");
      const json = error.toJSON();
      expect(json.name).toBe("AppError");
      expect(json.message).toBe("User not found");
      expect(json.statusCode).toBe(404);
      expect(json.errorCode).toBe("NOT_FOUND");
      expect(json.timestamp).toBeDefined();
    });

    it("should include metadata when present", () => {
      const error = AppError.badRequest("Error", { metadata: { field: "value" } });
      const json = error.toJSON();
      expect(json.metadata).toEqual({ field: "value" });
    });
  });
});