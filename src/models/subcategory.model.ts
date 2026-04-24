import { Optional } from "sequelize";
import {
  Model,
  Table,
  PrimaryKey,
  ForeignKey,
  AutoIncrement,
  Column,
  DataType,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";
import Category from "./category.model";
import SubCategoryItem from "./subcategoryitem.model";

// #region interfaces
interface SubCategoryAttributes {
    id: number;
    name: string;
    description: string;
    categoryId: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
};

interface SubCategoryCreationAttributes extends Optional<
  SubCategoryAttributes,
  'id' | 'description' | 'createdAt' | 'updatedAt' | 'deletedAt'
> {};
// #endregion interfaces

@Table
class SubCategory extends Model<SubCategoryAttributes, SubCategoryCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.TEXT)
  declare description: string;

  @ForeignKey(() => Category)
  @Column(DataType.INTEGER)
  declare categoryId: number;

  @BelongsTo(() => Category)
  declare category: Category;

  @HasMany(() => SubCategoryItem)
  declare items: SubCategoryItem[];

// #region timestamps
  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date;
// #endregion timestamps
}

export default SubCategory;