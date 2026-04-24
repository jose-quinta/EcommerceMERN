import { Table, Column, Model, DataType, PrimaryKey, AutoIncrement, ForeignKey, BeforeCreate, BeforeUpdate } from 'sequelize-typescript';
import { Optional } from 'sequelize';

import Customer from './customer.model';

interface AddressAttributes {
  id: number;
  customerId: number;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

interface AddressCreationAttributes extends Optional<AddressAttributes, 'id' | 'createdAt' | 'updatedAt' | 'deletedAt'> {};

@Table
class Address extends Model<AddressAttributes, AddressCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Customer)
  @Column(DataType.INTEGER)
  declare customerId: number;

  @Column(DataType.STRING)
  declare street: string;

  @Column(DataType.STRING)
  declare city: string;

  @Column(DataType.STRING)
  declare state: string;

  @Column(DataType.STRING)
  declare zipCode: string;

  @Column(DataType.STRING)
  declare country: string;

  @Column(DataType.DATE)
  declare createdAt: Date;

  @Column(DataType.DATE)
  declare updatedAt: Date;

  @Column(DataType.DATE)
  declare deletedAt: Date | null;

  @BeforeCreate
  static createTimestamps = async (instance: Address) => {
    const now = new Date();
    instance.createdAt = now;
    instance.updatedAt = now;
  }

  @BeforeUpdate
  static updateTimestamps = async (instance: Address) => {
    instance.updatedAt = new Date();
  }
}

export default Address;