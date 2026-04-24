import Category from "../models/category.model";

export default class CategoryService {
  async getCategories(): Promise<Category[]> {
    return await Category.findAll();
  }

  async getCategoryById(id: number): Promise<Category | null> {
    return await Category.findByPk(id);
  }

  async getCategoryByName(name: string): Promise<Category | null> {
    return await Category.findOne({ where: { name } });
  }

  async createCategory(data: { name: string, description: string }): Promise<Category> {
    return await Category.create(data);
  }

  async updateCategory(id: number, data: { name?: string, description?: string }): Promise<Category | null> {
    const category = await Category.findByPk(id);
    if (!category) {
      return null;
    }
    await category.update(data);
    return category;
  }

  async deleteCategory(id: number): Promise<boolean> {
    const deletedCount = await Category.destroy({ where: { id } });
    return deletedCount > 0;
  }
};