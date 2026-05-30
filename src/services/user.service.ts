import User from "../models/auth/user.model";
import Role from "../models/auth/role.model";

export default class UserService {
  async getUsers(): Promise<User[]> {
    return await User.findAll({ include: [Role] });
  }

  async getUserById(id: number): Promise<User | null> {
    return await User.findByPk(id, { include: [Role] });
  }

  async getUserByUsername(username: string): Promise<User | null> {
    return await User.findOne({ where: { username } });
  }

  async createUser(data: { username: string, password: string, roleId?: number }): Promise<User> {
    return await User.create(data);
  }

  async updateUser(id: number, data: { username?: string, password?: string, roleId?: number }): Promise<User | null> {
    const user = await User.findByPk(id);
    if (!user) {
      return null;
    }
    await user.update(data);
    return user;
  }

  async deleteUser(id: number): Promise<boolean> {
    const deleted = await User.destroy({ where: { id } });
    return deleted > 0;
  }

  async userExists(username: string): Promise<boolean> {
    const user = await User.findOne({ where: { username } });
    return user !== null;
  }
}