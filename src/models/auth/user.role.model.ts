import { Model, Table, Column, DataType, ForeignKey, PrimaryKey, CreatedAt, UpdatedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import User from './user.model';
import Role from './role.model';

interface UserRoleAttributes {
  userId: number;
  roleId: number;
  createdAt: Date;
  updatedAt: Date;
}

interface UserRoleCreationAttributes extends Optional<UserRoleAttributes, 'userId' | 'roleId' | 'createdAt' | 'updatedAt'> {};

@Table
class UserRole extends Model<UserRoleAttributes, UserRoleCreationAttributes> {
  @PrimaryKey
  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  declare userId: number;

  @PrimaryKey
  @ForeignKey(() => Role)
  @Column(DataType.INTEGER)
  declare roleId: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}

export default UserRole;