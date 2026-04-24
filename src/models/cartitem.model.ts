import { Model, Table, Column, DataType, PrimaryKey, AutoIncrement, ForeignKey, CreatedAt, UpdatedAt, DeletedAt } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import Cart from './cart.model';
import SubCategoryItem from './subcategoryitem.model';


interface CartItemAttributes {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface CartItemCreationAttributes extends Optional<CartItemAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class CartItem extends Model<CartItemAttributes, CartItemCreationAttributes> implements CartItemAttributes {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Cart)
  @Column(DataType.INTEGER)
  declare cartId: number;

  @ForeignKey(() => SubCategoryItem)
  @Column(DataType.INTEGER)
  declare productId: number;

  @Column(DataType.INTEGER)
  declare quantity: number;

  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date | null;
}

export default CartItem;