import { describe, it, expect } from "vitest";
import { validateId, parseId } from "../helpers/validate.id.helper";
import AppError from "../errors/app.error";

describe("validate.id.helper", () => {
  describe("validateId", () => {
    it("should not throw for valid positive id", () => {
      expect(() => validateId("User", 1)).not.toThrow();
    });

    it("should throw for zero id", () => {
      expect(() => validateId("User", 0)).toThrow(AppError);
    });

    it("should throw for negative id", () => {
      expect(() => validateId("User", -1)).toThrow(AppError);
    });

    it("should throw for non-integer id", () => {
      expect(() => validateId("User", 1.5)).toThrow(AppError);
    });

    it("should throw for mismatched ids", () => {
      expect(() => validateId("User", 1, 2)).toThrow(AppError);
    });

    it("should not throw for matching ids", () => {
      expect(() => validateId("User", 1, 1)).not.toThrow();
    });
  });

  describe("parseId", () => {
    it("should parse valid string id", () => {
      expect(parseId("1", "User")).toBe(1);
    });

    it("should throw for undefined id", () => {
      expect(() => parseId(undefined, "User")).toThrow(AppError);
    });

    it("should throw for invalid string id", () => {
      expect(() => parseId("abc", "User")).toThrow(AppError);
    });

    it("should throw for zero string id", () => {
      expect(() => parseId("0", "User")).toThrow(AppError);
    });

    it("should throw for negative string id", () => {
      expect(() => parseId("-1", "User")).toThrow(AppError);
    });
  });
});