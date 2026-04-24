import { Model, Table, Column, DataType, PrimaryKey, AutoIncrement, ForeignKey, BeforeCreate, BeforeUpdate, Default, BelongsTo, HasOne, Association } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import bcrypt from 'bcryptjs';

import Role from './role.model';
import Token from './token.model';

interface UserAttributes {
  id: number;
  username: string;
  password: string;
  hashedPassword: string;
  roleId: number;
  role: Role;
  tokenId: number;
  tokenVersion: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'hashedPassword' | 'roleId' | 'role' | 'tokenId' | 'tokenVersion' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class User extends Model<UserAttributes, UserCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column(DataType.STRING)
  declare username: string;

  @Column(DataType.VIRTUAL)
  declare password: string;

  @Column(DataType.STRING)
  declare hashedPassword: string;

  @ForeignKey(() => Role)
  @Column(DataType.INTEGER)
  declare roleId: number;

  @BelongsTo(() => Role)
  declare role: Role;

  @ForeignKey(() => Token)
  @Column(DataType.INTEGER)
  declare tokenId: number;

  @HasOne(() => Token)
  declare token: Token;

  @Default(1)
  @Column(DataType.INTEGER)
  declare tokenVersion: number;

  @Column(DataType.DATE)
  declare createdAt: Date;

  @Column(DataType.DATE)
  declare updatedAt: Date;

  @Column(DataType.DATE)
  declare deletedAt: Date | null;

  @BeforeCreate
  static createTimestamps = async (instance: User) => {
    const now = new Date();
    instance.createdAt = now;
    instance.updatedAt = now;
  }

  @BeforeUpdate
  static updateTimestamp = async (instance: User) => {
    instance.updatedAt = new Date();
  }

  @BeforeCreate
  @BeforeUpdate
  static hashPassword = async (instance: User) : Promise<void> => {
    const saltRounds = 10;
    if (instance.password)
      instance.hashedPassword = await bcrypt.hash(instance.password, saltRounds);
  }

  async checkPassword(password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.hashedPassword);
  }
}

export default User;