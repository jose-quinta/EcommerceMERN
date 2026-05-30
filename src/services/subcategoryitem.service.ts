import SubCategoryItem from "../models/subcategoryitem.model";

interface DateRequest {
  name: string,
  description?: string,
  price: number,
  stock: number,
  imageUrl?: string,
  sku?: string,
  status: string,
  subCategoryId: number
};

export default class SubCategoryItemService {
  async getSubCategoryItems() : Promise<SubCategoryItem[]> {
    return await SubCategoryItem.findAll();
  }

  async getItemsBySubCategoryId(subCategoryId: number): Promise<SubCategoryItem[]> {
    return await SubCategoryItem.findAll({ where: { subCategoryId } });
  }

  async getSubCategoryItemById(id: number) : Promise<SubCategoryItem | null> {
    return await SubCategoryItem.findByPk(id);
  }

  async createSubCategoryItem(
    data: DateRequest
  ) : Promise<SubCategoryItem> {
    return await SubCategoryItem.create(data);
  }

  async updateSubCategoryItem(
    id: number, data: DateRequest
  ) : Promise<SubCategoryItem | null> {
    const existingSubCategoryItem = await SubCategoryItem.findByPk(id);
    if (!existingSubCategoryItem) {
      return null;
    }

    await existingSubCategoryItem.update(data);
    return existingSubCategoryItem;
  }

  async deleteSubCategoryItem(id: number) : Promise<boolean> {
    const deletedCount = await SubCategoryItem.destroy({ where: { id } });
    return deletedCount > 0;
  }
}