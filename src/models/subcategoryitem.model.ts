import { col, Optional } from "sequelize";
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
} from "sequelize-typescript";
import SubCategory from "./subcategory.model";

// #region interfaces
interface SubCategoryItemAttributes {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl: string;
    sku: string;
    status: string;
    subCategoryId: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
};

interface SubCategoryItemCreationAttributes extends Optional<
  SubCategoryItemAttributes,
  'id' | 'description' | 'imageUrl' | 'sku' | 'createdAt' | 'updatedAt' | 'deletedAt'
> {};
// #endregion interfaces

@Table
class SubCategoryItem extends Model<SubCategoryItemAttributes, SubCategoryItemCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.TEXT)
  declare description: string;

  @Column(DataType.DECIMAL(10, 2))
  declare price: number;

  @Column(DataType.INTEGER)
  declare stock: number;

  @Column(DataType.STRING)
  declare imageUrl: string;

  @Column(DataType.STRING)
  declare sku: string;

  @Column(DataType.STRING)
  declare status: string;

  @ForeignKey(() => SubCategory)
  @Column(DataType.INTEGER)
  declare subCategoryId: number;

  @BelongsTo(() => SubCategory)
  declare subCategory: SubCategory;

// #region timestamps
  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date;
// #endregion timestamps
}

export default SubCategoryItem;