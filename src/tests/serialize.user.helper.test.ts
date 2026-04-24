import { describe, it, expect } from "vitest";
import { serializeUser } from "../helpers/serialize.user.helper";
import type { TokenPayload } from "../helpers/create.token.helper";

describe("serialize.user.helper", () => {
  it("should serialize user with role", () => {
    const user = {
      id: 1,
      username: "testuser",
      role: { name: "admin" },
    };

    const result = serializeUser(user);

    expect(result).toEqual({
      id: 1,
      username: "testuser",
      role: "admin",
    } as TokenPayload);
  });

  it("should preserve all user fields", () => {
    const user = {
      id: 42,
      username: "john_doe",
      role: { name: "customer" },
    };

    const result = serializeUser(user);

    expect(result.id).toBe(42);
    expect(result.username).toBe("john_doe");
    expect(result.role).toBe("customer");
  });
});