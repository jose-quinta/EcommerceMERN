import Role from "../models/auth/role.model";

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
}