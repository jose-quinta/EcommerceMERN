import { Model, Table, Column, DataType, PrimaryKey, AutoIncrement, ForeignKey, CreatedAt, UpdatedAt, DeletedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import Order from './order.model';

interface PaymentAttributes {
  id: number;
  orderId: number;
  paymentDate: Date;
  paymentMethod: string;
  amount: number;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface PaymentCreationAttributes extends Optional<PaymentAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class Payment extends Model<PaymentAttributes, PaymentCreationAttributes> implements PaymentAttributes {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @Column(DataType.INTEGER)
  declare orderId: number;

  @Column(DataType.DATE)
  declare paymentDate: Date;

  @Column(DataType.STRING)
  declare paymentMethod: string;

  @Column(DataType.DECIMAL(10, 2))
  declare amount: number;

  @Column(DataType.STRING)
  declare status: string;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date | null;
}

export default Payment;