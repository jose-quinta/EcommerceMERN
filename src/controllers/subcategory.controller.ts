import { Request, Response } from 'express';
import SubCategoryService from '../services/subcategory.service';
import { validateId } from '../helpers/validate.id.helper';
import AppError from '../errors/app.error';

const subCategoryService = new SubCategoryService();

export const getSubCategories = async (req: Request, res: Response) => {
    const subCategories = await subCategoryService.getSubCategories();

    res.json(subCategories);
};

export const getSubCategoriesByCategoryId = async (req: Request, res: Response) => {
    const { categoryId } = req.params;

    validateId("Category", Number(categoryId));

    const subCategories = await subCategoryService.getSubCategoriesByCategoryId(Number(categoryId));

    res.json(subCategories);
};

export const getSubCategoryById = async (req: Request, res: Response) => {
    const { id } = req.params;

    validateId("Subcategory", Number(id));

    const subCategory = await subCategoryService.getSubCategoryById(Number(id));

    if (!subCategory)
        throw new AppError('Subcategory not found', 404);

    res.json(subCategory);
};

export const createSubCategory = async (req: Request, res: Response) => {
    const { name, description, categoryId } = req.body;
    const existingSubCategory = await subCategoryService.getSubCategoryByName(name);

    if (existingSubCategory)
        throw new AppError('Subcategory with the same name already exists', 400);

    const newSubCategory = await subCategoryService.createSubCategory({ name, description, categoryId });

    res.status(201).json(newSubCategory);
};

export const updateSubCategory = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, description, categoryId } = req.body;

    validateId("Subcategory", Number(id));

    const subCategory = await subCategoryService.updateSubCategory(Number(id), { name, description, categoryId });

    if (!subCategory)
        throw new AppError('Subcategory not found', 404);

    res.status(200).json(subCategory);
};

export const deleteSubCategory = async (req: Request, res: Response) => {
    const { id } = req.params;

    validateId("Subcategory", Number(id));

    const deleted = await subCategoryService.deleteSubCategory(Number(id));

    if (!deleted)
        throw new AppError('Subcategory not found', 404);

    res.status(204).send();
};
