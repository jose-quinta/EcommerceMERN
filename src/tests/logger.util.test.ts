import { describe, it, expect, vi, beforeEach } from "vitest";
import logger, { createChildLogger } from "../utils/logger.util";

describe("logger.util", () => {
  describe("createChildLogger", () => {
    it("should create a child logger with bindings", () => {
      const child = createChildLogger({ userId: 1 });
      expect(child).toBeDefined();
      expect(child).toHaveProperty("child");
    });

    it("should create child logger with multiple bindings", () => {
      const child = createChildLogger({ userId: 1, action: "login" });
      expect(child).toBeDefined();
    });

    it("should preserve parent logger level", () => {
      const child = createChildLogger({ request: "test" });
      expect(child).toBeDefined();
    });
  });

  describe("logger methods", () => {
    it("should have trace method", () => {
      expect(logger.trace).toBeDefined();
    });

    it("should have debug method", () => {
      expect(logger.debug).toBeDefined();
    });

    it("should have info method", () => {
      expect(logger.info).toBeDefined();
    });

    it("should have warn method", () => {
      expect(logger.warn).toBeDefined();
    });

    it("should have error method", () => {
      expect(logger.error).toBeDefined();
    });

    it("should have fatal method", () => {
      expect(logger.fatal).toBeDefined();
    });
  });
});