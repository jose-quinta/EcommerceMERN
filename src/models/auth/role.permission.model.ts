import { Model, Table, Column, DataType, ForeignKey, PrimaryKey, CreatedAt, UpdatedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import Role from './role.model';
import Permission from './permission.model';

interface RolePermissionAttributes {
  roleId: number;
  permissionId: number;
  createdAt: Date;
  updatedAt: Date;
}

interface RolePermissionCreationAttributes extends Optional<RolePermissionAttributes, 'roleId' | 'permissionId' | 'createdAt' | 'updatedAt'> {};

@Table
class RolePermission extends Model<RolePermissionAttributes, RolePermissionCreationAttributes> {
  @PrimaryKey
  @ForeignKey(() => Role)
  @Column(DataType.INTEGER)
  declare roleId: number;

  @PrimaryKey
  @ForeignKey(() => Permission)
  @Column(DataType.INTEGER)
  declare permissionId: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;
}

export default RolePermission;