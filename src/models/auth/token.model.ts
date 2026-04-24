import { Model, Table, Column, DataType, PrimaryKey, AutoIncrement, ForeignKey, CreatedAt, UpdatedAt, DeletedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import User from './user.model';

interface TokenAttributes {
  id: number;
  userId: number;
  accessToken: string;
  refreshToken: string;
  issuedAt: Date;
  expiresAt: Date;
  isRevoked: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface TokenCreationAttributes extends Optional<TokenAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class Token extends Model<TokenAttributes, TokenCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  declare userId: number;

  @Column(DataType.STRING)
  declare accessToken: string;

  @Column(DataType.STRING)
  declare refreshToken: string;

  @Column(DataType.DATE)
  declare issuedAt: Date;

  @Column(DataType.DATE)
  declare expiresAt: Date;

  @Column(DataType.BOOLEAN)
  declare isRevoked: boolean;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date | null;
}

export default Token;