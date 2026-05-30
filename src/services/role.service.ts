import Role from "../models/auth/role.model";
import RolePermission from "../models/auth/role.permission.model";
import Permission from "../models/auth/permission.model";

export default class RoleService {
  async getRoles(): Promise<Role[]> {
    return await Role.findAll();
  }

  async getRoleById(id: number): Promise<Role | null> {
    return await Role.findByPk(id);
  }

  async getRoleByName(name: string): Promise<Role | null> {
    return await Role.findOne({ where: { name } });
  }

  async createRole(data: { name: string }): Promise<Role> {
    return await Role.create(data);
  }

  async updateRole(id: number, data: { name?: string }): Promise<Role | null> {
    const role = await Role.findByPk(id);
    if (!role) {
      return null;
    }
    await role.update(data);
    return role;
  }

  async deleteRole(id: number): Promise<boolean> {
    const deletedCount = await Role.destroy({ where: { id } });
    return deletedCount > 0;
  }

  async getRolePermissions(roleId: number): Promise<Permission[]> {
    const role = await Role.findByPk(roleId);
    if (!role) {
      return [];
    }
    const rolePermissions = await RolePermission.findAll({ where: { roleId } });
    const permissionIds = rolePermissions.map(rp => rp.permissionId);
    if (permissionIds.length === 0) return [];
    return await Permission.findAll({ where: { id: permissionIds } });
  }

  async setRolePermissions(roleId: number, permissionIds: number[]): Promise<void> {
    await RolePermission.destroy({ where: { roleId } });
    if (permissionIds.length > 0) {
      const entries = permissionIds.map(permissionId => ({ roleId, permissionId }));
      await RolePermission.bulkCreate(entries);
    }
  }
}