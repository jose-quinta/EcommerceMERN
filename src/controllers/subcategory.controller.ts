import { Request, Response } from 'express';
import SubCategoryService from '../services/subcategory.service';
import { validateId } from '../helpers/validate.id.helper';
import AppError from '../errors/app.error';

const subCategoryService = new SubCategoryService();

export const getSubCategories = async (req: Request, res: Response) => {
    try {
        const subCategories = await subCategoryService.getSubCategories();

        if (!subCategories)
            throw new AppError('No subcategories found', 404);

        res.json(subCategories);
    } catch (error) {
        throw new AppError('Error fetching subcategories', 500);
    }
};

export const getSubCategoryById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        validateId("Subcategory", Number(id), Number(req.body.id));

        const subCategory = await subCategoryService.getSubCategoryById(Number(id));

        if (!subCategory)
            throw new AppError('Subcategory not found', 404);

        res.json(subCategory);
    } catch (error) {
        throw new AppError('Error fetching subcategory', 500);
    }
};

export const createSubCategory = async (req: Request, res: Response) => {
    try {
        const { name, description, categoryId } = req.body;
        const existingSubCategory = await subCategoryService.getSubCategoryByName(name);

        if (existingSubCategory)
            throw new AppError('Subcategory with the same name already exists', 400);

        const newSubCategory = await subCategoryService.createSubCategory({ name, description, categoryId });

        res.status(201).json(newSubCategory);
    } catch (error) {
        throw new AppError('Error creating subcategory', 500);
    }
};

export const updateSubCategory = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, description, categoryId } = req.body;

        validateId("Subcategory", Number(id), Number(req.body.id));

        const subCategory = await subCategoryService.updateSubCategory(Number(id), { name, description, categoryId });

        if (!subCategory)
            throw new AppError('Subcategory not found', 404);

        res.status(200).json(subCategory);
    } catch (error) {
        throw new AppError('Error updating subcategory', 500);
    }
};

export const deleteSubCategory = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        validateId("Subcategory", Number(id));

        const deleted = await subCategoryService.deleteSubCategory(Number(id));

        if (!deleted)
            throw new AppError('Subcategory not found', 404);

        res.status(204).json({ message: 'Subcategory deleted successfully' });
    } catch (error) {
        throw new AppError('Error deleting subcategory', 500);
    }
};
