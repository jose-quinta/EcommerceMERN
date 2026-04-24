import { Model, Table, Column, DataType, PrimaryKey, AutoIncrement, ForeignKey, CreatedAt, UpdatedAt, DeletedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import Customer from './auth/customer.model';

interface CartAttributes {
  id: number;
  customerId: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface CartCreationAttributes extends Optional<CartAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class Cart extends Model<CartAttributes, CartCreationAttributes> implements CartAttributes {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Customer)
  @Column(DataType.INTEGER)
  declare customerId: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date | null;
}

export default Cart;