import { describe, it, expect, vi, beforeEach } from "vitest";
import UserService from "../../services/user.service";

vi.mock("../../models/auth/user.model", () => ({
  default: {
    findAll: vi.fn(),
    findByPk: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    destroy: vi.fn(),
  },
}));

describe("UserService", () => {
  let userService: UserService;
  const mockUser = { id: 1, username: "testuser", update: vi.fn(), destroy: vi.fn() };

  beforeEach(() => {
    userService = new UserService();
    vi.clearAllMocks();
  });

  describe("getUsers", () => {
    it("should return all users", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findAll as ReturnType<typeof vi.fn>).mockResolvedValue([mockUser]);

      const result = await userService.getUsers();

      expect(result).toEqual([mockUser]);
      expect(User.default.findAll).toHaveBeenCalled();
    });
  });

  describe("getUserById", () => {
    it("should return user by id", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockUser);

      const result = await userService.getUserById(1);

      expect(result).toEqual(mockUser);
    });

    it("should return null for non-existent user", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await userService.getUserById(999);

      expect(result).toBeNull();
    });
  });

  describe("getUserByUsername", () => {
    it("should return user by username", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(mockUser);

      const result = await userService.getUserByUsername("testuser");

      expect(result).toEqual(mockUser);
    });
  });

  describe("createUser", () => {
    it("should create a user", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockUser);

      const result = await userService.createUser({ username: "test", password: "pass" });

      expect(result).toEqual(mockUser);
    });
  });

  describe("updateUser", () => {
    it("should update user", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockUser);

      const result = await userService.updateUser(1, { username: "newName" });

      expect(mockUser.update).toHaveBeenCalledWith({ username: "newName" });
    });

    it("should return null if user not found", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await userService.updateUser(999, { username: "newName" });

      expect(result).toBeNull();
    });
  });

  describe("deleteUser", () => {
    it("should delete user", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(1);

      const result = await userService.deleteUser(1);

      expect(result).toBe(true);
    });

    it("should return false if user not deleted", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(0);

      const result = await userService.deleteUser(999);

      expect(result).toBe(false);
    });
  });

  describe("userExists", () => {
    it("should return true if user exists", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(mockUser);

      const result = await userService.userExists("testuser");

      expect(result).toBe(true);
    });

    it("should return false if user not found", async () => {
      const User = await import("../../models/auth/user.model");
      (User.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await userService.userExists("nonexistent");

      expect(result).toBe(false);
    });
  });
});