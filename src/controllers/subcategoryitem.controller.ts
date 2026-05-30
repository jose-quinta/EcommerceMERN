import { Request, Response } from "express";
import SubCategoryItemService from "../services/subcategoryitem.service";
import AppError from "../errors/app.error";
import { validateId } from "../helpers/validate.id.helper";

const subCategoryItemService = new SubCategoryItemService();

export const getSubcategoryItems = async (req: Request, res: Response) => {
  const subCategoryItems = await subCategoryItemService.getSubCategoryItems();

  res.json(subCategoryItems);
};

export const getItemsBySubCategoryId = async (req: Request, res: Response) => {
  const { subCategoryId } = req.params;

  validateId("SubCategory", Number(subCategoryId));

  const items = await subCategoryItemService.getItemsBySubCategoryId(Number(subCategoryId));

  res.json(items);
};

export const getSubcategoryItemById = async (req: Request, res: Response) => {
  const { id } = req.params;

  validateId("Subcategory item", Number(id));

  const subCategoryItem = await subCategoryItemService.getSubCategoryItemById(Number(id));

  if (!subCategoryItem)
    throw new AppError(`Subcategory item with ID ${id} not found`, 404);

  res.json(subCategoryItem);
};

export const createSubcategoryItem = async (req: Request, res: Response) => {
  const { name, description, price, stock, imageUrl, sku, status, subCategoryId } = req.body;

  const newSubCategoryItem = await subCategoryItemService.createSubCategoryItem({
    name, description, price, stock, imageUrl, sku, status, subCategoryId
  });

  res.status(201).json(newSubCategoryItem);
};

export const updateSubcategoryItem = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, price, stock, imageUrl, sku, status, subCategoryId } = req.body;

  validateId("Subcategory item", Number(id));

  const updatedSubCategoryItem = await subCategoryItemService.updateSubCategoryItem(
    Number(id), { name, description, price, stock, imageUrl, sku, status, subCategoryId }
  );

  if (!updatedSubCategoryItem)
    throw new AppError(`Subcategory item with ID ${id} not found`, 404);

  res.json(updatedSubCategoryItem);
};

export const deleteSubcategoryItem = async (req: Request, res: Response) => {
  const { id } = req.params;

  validateId("Subcategory item", Number(id));

  const deleted = await subCategoryItemService.deleteSubCategoryItem(Number(id));

  if (!deleted)
    throw new AppError(`Subcategory item with ID ${id} not found`, 404);

  res.status(204).send();
};
