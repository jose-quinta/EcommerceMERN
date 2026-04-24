import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, ForeignKey, CreatedAt, UpdatedAt, DeletedAt } from "sequelize-typescript";
import { Optional } from "sequelize";

import Order from "./order.model";
import SubCategoryItem from "./subcategoryitem.model";

interface OrderItemAttributes {
  id: number;
  orderId: number;
  productId: number;
  quantity: number;
  price: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface OrderItemCreationAttributes extends Optional<OrderItemAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class OrderItem extends Model<OrderItemAttributes, OrderItemCreationAttributes> implements OrderItemAttributes {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @Column(DataType.INTEGER)
  declare orderId: number;

  @ForeignKey(() => SubCategoryItem)
  @Column(DataType.INTEGER)
  declare productId: number;

  @Column(DataType.INTEGER)
  declare quantity: number;

  @Column(DataType.DECIMAL(10, 2))
  declare price: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date | null;
}

export default OrderItem;