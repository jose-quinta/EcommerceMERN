import { Request, Response } from "express";
import PermissionService from "../services/permission.service";
import AppError from "../errors/app.error";

const permissionService = new PermissionService();

export const getPermissions = async (req: Request, res: Response) => {
  try {
    const permissions = await permissionService.getPermissions();
    res.json(permissions);
  } catch (error) {
    throw new AppError("Error fetching permissions", 500);
  }
};

export const getPermissionById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const permission = await permissionService.getPermissionById(Number(id));

    if (!permission) {
      throw new AppError(`Permission with ID ${id} not found`, 404);
    }

    res.json(permission);
  } catch (error) {
    throw new AppError("Error fetching permission", 500);
  }
};

export const createPermission = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    const exists = await permissionService.getPermissionByName(name);
    if (exists) {
      throw new AppError("Permission with the same name already exists", 400);
    }

    const newPermission = await permissionService.createPermission({ name });

    res.status(201).json(newPermission);
  } catch (error) {
    throw new AppError("Error creating permission", 500);
  }
};

export const updatePermission = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedPermission = await permissionService.updatePermission(Number(id), { name });

    if (!updatedPermission) {
      throw new AppError(`Permission with ID ${id} not found`, 404);
    }

    res.json(updatedPermission);
  } catch (error) {
    throw new AppError("Error updating permission", 500);
  }
};

export const deletePermission = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await permissionService.deletePermission(Number(id));

    if (!deleted) {
      throw new AppError(`Permission with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting permission", 500);
  }
};