import Permission from "../models/auth/permission.model";

export default class PermissionService {
  async getPermissions(): Promise<Permission[]> {
    return await Permission.findAll();
  }

  async getPermissionById(id: number): Promise<Permission | null> {
    return await Permission.findByPk(id);
  }

  async getPermissionByName(name: string): Promise<Permission | null> {
    return await Permission.findOne({ where: { name } });
  }

  async createPermission(data: { name: string }): Promise<Permission> {
    return await Permission.create(data);
  }

  async updatePermission(id: number, data: { name?: string }): Promise<Permission | null> {
    const permission = await Permission.findByPk(id);
    if (!permission) {
      return null;
    }
    await permission.update(data);
    return permission;
  }

  async deletePermission(id: number): Promise<boolean> {
    const deletedCount = await Permission.destroy({ where: { id } });
    return deletedCount > 0;
  }
}