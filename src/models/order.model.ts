import { Table, Column, Model, DataType, PrimaryKey, ForeignKey, AutoIncrement, CreatedAt, UpdatedAt, DeletedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import Customer from './auth/customer.model';

interface OrderAttributes {
  id: number;
  customerId: number;
  orderDate: Date;
  status: string;
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
};

interface OrderCreationAttributes extends Optional<OrderAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt' > {};

@Table
class Order extends Model<OrderAttributes, OrderCreationAttributes> implements OrderAttributes {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Customer)
  @Column(DataType.INTEGER)
  declare customerId: number;

  @Column(DataType.DATE)
  declare orderDate: Date;

  @Column(DataType.STRING)
  declare status: string;

  @Column(DataType.DECIMAL(10, 2))
  declare totalAmount: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date | null;
}

export default Order;