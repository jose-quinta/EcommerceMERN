import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, ForeignKey, BeforeCreate, BeforeUpdate } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import User from './user.model';

interface CustomerAttributes {
  id: number;
  userId: number;
  name: string;
  lastName: string;
  phone: string;
  dateBirth: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface CustomerCreationAttributes extends Optional<CustomerAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class Customer extends Model<CustomerAttributes, CustomerCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => User)
  @Column(DataType.INTEGER)
  declare userId: number;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.STRING)
  declare lastName: string;

  @Column(DataType.STRING)
  declare phone: string;

  @Column(DataType.DATE)
  declare dateBirth: Date;

  @Column(DataType.DATE)
  declare createdAt: Date;

  @Column(DataType.DATE)
  declare updatedAt: Date;

  @Column(DataType.DATE)
  declare deletedAt: Date | null;

  @BeforeCreate
  static createTimestamps = async (instance: Customer) => {
    const now = new Date();
    instance.createdAt = now;
    instance.updatedAt = now;
  }

  @BeforeUpdate
  static updateTimestamps = async (instance: Customer) => {
    instance.updatedAt = new Date();
  }

}

export default Customer;