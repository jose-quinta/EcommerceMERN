import { Optional } from "sequelize";
import {
  Model,
  Table,
  PrimaryKey,
  AutoIncrement,
  Column,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  HasMany,
} from "sequelize-typescript";

import SubCategory from "./subcategory.model";

// #region interfaces
interface CategoryAttributes {
    id: number;
    name: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
};

interface CategoryCreationAttributes extends Optional<
  CategoryAttributes,
  'id' | 'description' | 'createdAt' | 'updatedAt' | 'deletedAt'
> {};
// #endregion interfaces

@Table
class Category extends Model<CategoryAttributes, CategoryCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.TEXT)
  declare description: string;

  @HasMany(() => SubCategory)
  declare subCategories: SubCategory[];

// #region timestamps
  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date;
// #endregion timestamps
};

export default Category;