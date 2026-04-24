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
} from "sequelize-typescript";
import SubCategory from "./subcategory.model";
import { Col } from "sequelize/lib/utils";

// #region interfaces
interface SubCategoryItemAttributes {
    id: number;
    name: string;
    description: string;
    subCategoryId: number;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
};

interface SubCategoryItemCreationAttributes extends Optional<
  SubCategoryItemAttributes,
  'id' | 'description' | 'createdAt' | 'updatedAt' | 'deletedAt'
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
  declare barcode: string;

  @Column(DataType.STRING)
  declare manufacturer: string;

  @Column(DataType.STRING)
  declare supplier: string;

  @Column(DataType.STRING)
  declare weight: string;

  @Column(DataType.STRING)
  declare dimensions: string;

  @Column(DataType.STRING)
  declare color: string;

  @Column(DataType.STRING)
  declare material: string;

  @Column(DataType.STRING)
  declare size: string;

  @Column(DataType.STRING)
  declare warranty: string;

  @Column(DataType.STRING)
  declare rating: string;

  @Column(DataType.STRING)
  declare reviews: string;

  @Column(DataType.STRING)
  declare tags: string;

  @Column(DataType.STRING)
  declare metaTitle: string;

  @Column(DataType.STRING)
  declare metaDescription: string;

  @Column(DataType.STRING)
  declare metaKeywords: string;

  @Column(DataType.STRING)
  declare slug: string;

  @Column(DataType.STRING)
  declare status: string;

  @Column(DataType.INTEGER)
  declare sortOrder: number;

  @Column(DataType.INTEGER)
  declare viewCount: number;

  @Column(DataType.INTEGER)
  declare purchaseCount: number;

  @Column(DataType.INTEGER)
  declare ratingCount: number;

  @Column(DataType.DECIMAL(3, 2))
  declare averageRating: number;

  @Column(DataType.STRING)
  declare seoTitle: string;

  @Column(DataType.STRING)
  declare seoDescription: string;

  @Column(DataType.STRING)
  declare seoKeywords: string;

  @Column(DataType.STRING)
  declare seoSlug: string;

  @Column(DataType.STRING)
  declare seoStatus: string;

  @Column(DataType.INTEGER)
  declare seoSortOrder: number;

  @Column(DataType.INTEGER)
  declare seoViewCount: number;

  @Column(DataType.INTEGER)
  declare seoPurchaseCount: number;

  @Column(DataType.INTEGER)
  declare seoRatingCount: number;

  @Column(DataType.DECIMAL(3, 2))
  declare seoAverageRating: number;

  @Column(DataType.STRING)
  declare seoMetaTitle: string;

  @Column(DataType.STRING)
  declare seoMetaDescription: string;

  @Column(DataType.STRING)
  declare seoMetaKeywords: string;

  @ForeignKey(() => SubCategory)
  @Column(DataType.INTEGER)
  declare subCategoryId: number;

// #region timestamps
  @CreatedAt
  declare createdAt: Date;

  @UpdatedAt
  declare updatedAt: Date;

  @DeletedAt
  declare deletedAt: Date;
// #endregion timestamps
};

export default SubCategoryItem;