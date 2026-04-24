import { Request, Response } from "express";
import SubCategoryItemService from "../services/subcategoryitem.service";
import AppError from "../errors/app.error";
import { validateId } from "../helpers/validate.id.helper";

const subCategoryItemService = new SubCategoryItemService();

export const getSubcategoryItems = async (req: Request, res: Response) => {
  try {
    const subCategoryItems = await subCategoryItemService.getSubCategoryItems();

    if (!subCategoryItems)
      throw new AppError("No subcategory items found", 404);

    res.json(subCategoryItems);
  } catch (error) {
    throw new AppError("Failed to get subcategory items", 500);
  }
};

export const getSubcategoryItemById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    validateId("Subcategory item", Number(id), Number(req.body.id));

    const subCategoryItem = await subCategoryItemService.getSubCategoryItemById(Number(id));

    if (!subCategoryItem)
      throw new AppError(`Subcategory item with ID ${id} not found`, 404);

    res.json(subCategoryItem);
  } catch (error) {
    throw new AppError("Failed to get subcategory item", 500);
  }
};

export const createSubcategoryItem = async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock, imageUrl, sku, status, subCategoryId } = req.body;

    const newSubCategoryItem = await subCategoryItemService.createSubCategoryItem({
      name, description, price, stock, imageUrl, sku, status, subCategoryId
    });

    res.status(201).json(newSubCategoryItem);
  } catch (error) {
    throw new AppError("Failed to create subcategory item", 500);
  }
};

export const updateSubcategoryItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, price, stock, imageUrl, sku, status, subCategoryId } = req.body;

    validateId("Subcategory item", Number(id), Number(req.body.id));

    const updatedSubCategoryItem = await subCategoryItemService.updateSubCategoryItem(
      Number(id), { name, description, price, stock, imageUrl, sku, status, subCategoryId }
    );

    if (!updatedSubCategoryItem)
      throw new AppError(`Subcategory item with ID ${id} not found`, 404);

    res.json(updatedSubCategoryItem);
  } catch (error) {
    throw new AppError("Failed to update subcategory item", 500);
  }
};

export const deleteSubcategoryItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    validateId("Subcategory item", Number(id));

    const deleted = await subCategoryItemService.deleteSubCategoryItem(Number(id));

    if (!deleted)
      throw new AppError(`Subcategory item with ID ${id} not found`, 404);

    res.status(204).json({ message: "Subcategory item deleted successfully" });
  } catch (error) {
    throw new AppError("Failed to delete subcategory item", 500);
  }
};
