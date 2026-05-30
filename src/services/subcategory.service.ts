import SubCategory from "../models/subcategory.model";

export default class SubCategoryService {
  async getSubCategories() : Promise<SubCategory[]> {
    return await SubCategory.findAll();
  }

  async getSubCategoryById(id: number) : Promise<SubCategory | null> {
    return await SubCategory.findByPk(id);
  }

  async getSubCategoriesByCategoryId(categoryId: number): Promise<SubCategory[]> {
    return await SubCategory.findAll({ where: { categoryId } });
  }

  async getSubCategoryByName(name: string) : Promise<SubCategory | null> {
    return await SubCategory.findOne({ where: { name } });
  }

  async createSubCategory(data: { name: string; description?: string; categoryId: number }) : Promise<SubCategory> {
    return await SubCategory.create(data);
  }

  async updateSubCategory(
    id: number, data: { name?: string; description?: string; categoryId?: number }
  ) : Promise<SubCategory | null> {
    const subCategory = await SubCategory.findByPk(id);
    if (!subCategory) {
      return null;
    }
    return await subCategory.update(data);
  }

  async deleteSubCategory(id: number) : Promise<boolean> {
    const deletedCount = await SubCategory.destroy({ where: { id } });
    return deletedCount > 0;
  }
};