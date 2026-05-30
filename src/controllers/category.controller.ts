import { Request, Response } from "express";
import CategoryService from "../services/category.service";
import { validateId } from "../helpers/validate.id.helper";
import AppError from "../errors/app.error";

const categoryService = new CategoryService();

export const getCategories = async (req: Request, res: Response) => {
    const categories = await categoryService.getCategories();

    res.status(200).json(categories);
};

export const getCategoryById = async (req: Request, res: Response) => {
    const { id } = req.params;

    validateId("Category", Number(id));

    const category = await categoryService.getCategoryById(Number(id));

    if (!category)
        throw new AppError(`Category with ID ${id} not found`, 404);

    res.status(200).json(category);
};

export const createCategory = async (req: Request, res: Response) => {
    const { name, description } = req.body;

    const existingCategory = await categoryService.getCategoryByName(name);

    if (existingCategory)
        throw new AppError("Category with the same name already exists", 400);

    const newCategory = await categoryService.createCategory({ name, description });

    res.status(201).json(newCategory);
};

export const updateCategory = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, description } = req.body;

    validateId("Category", Number(id));

    const updatedCategory = await categoryService.updateCategory(Number(id), { name, description });

    if (!updatedCategory)
        throw new AppError(`Category with ID ${id} not found`, 404);

    res.status(200).json(updatedCategory);
};

export const deleteCategory = async (req: Request, res: Response) => {
    const { id } = req.params;

    validateId("Category", Number(id));

    const deleted = await categoryService.deleteCategory(Number(id));

    if (!deleted)
        throw new AppError(`Category with ID ${id} not found`, 404);

    res.status(204).send();
};
