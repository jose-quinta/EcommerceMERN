import { describe, it, expect, vi, beforeEach } from "vitest";
import RoleService from "../../services/role.service";

vi.mock("../../models/auth/role.model", () => ({
  default: {
    findAll: vi.fn(),
    findByPk: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    destroy: vi.fn(),
  },
}));

describe("RoleService", () => {
  let roleService: RoleService;
  const mockRole = { id: 1, name: "admin", update: vi.fn(), destroy: vi.fn() };

  beforeEach(() => {
    roleService = new RoleService();
    vi.clearAllMocks();
  });

  describe("getRoles", () => {
    it("should return all roles", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.findAll as ReturnType<typeof vi.fn>).mockResolvedValue([mockRole]);

      const result = await roleService.getRoles();

      expect(result).toEqual([mockRole]);
    });
  });

  describe("getRoleById", () => {
    it("should return role by id", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockRole);

      const result = await roleService.getRoleById(1);

      expect(result).toEqual(mockRole);
    });

    it("should return null for non-existent role", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await roleService.getRoleById(999);

      expect(result).toBeNull();
    });
  });

  describe("getRoleByName", () => {
    it("should return role by name", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(mockRole);

      const result = await roleService.getRoleByName("admin");

      expect(result).toEqual(mockRole);
    });
  });

  describe("createRole", () => {
    it("should create a role", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockRole);

      const result = await roleService.createRole({ name: "moderator" });

      expect(result).toEqual(mockRole);
    });
  });

  describe("updateRole", () => {
    it("should update role", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockRole);

      await roleService.updateRole(1, { name: "superadmin" });

      expect(mockRole.update).toHaveBeenCalledWith({ name: "superadmin" });
    });

    it("should return null if role not found", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await roleService.updateRole(999, { name: "new" });

      expect(result).toBeNull();
    });
  });

  describe("deleteRole", () => {
    it("should delete role", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(1);

      const result = await roleService.deleteRole(1);

      expect(result).toBe(true);
    });

    it("should return false if role not deleted", async () => {
      const Role = await import("../../models/auth/role.model");
      (Role.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(0);

      const result = await roleService.deleteRole(999);

      expect(result).toBe(false);
    });
  });
});