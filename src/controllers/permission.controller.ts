import { Request, Response } from "express";
import PermissionService from "../services/permission.service";
import AppError from "../errors/app.error";

const permissionService = new PermissionService();

export const getPermissions = async (req: Request, res: Response) => {
  const permissions = await permissionService.getPermissions();
  res.json(permissions);
};

export const getPermissionById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const permission = await permissionService.getPermissionById(Number(id));

  if (!permission) {
    throw new AppError(`Permission with ID ${id} not found`, 404);
  }

  res.json(permission);
};

export const createPermission = async (req: Request, res: Response) => {
  const { name } = req.body;

  const exists = await permissionService.getPermissionByName(name);
  if (exists) {
    throw new AppError("Permission with the same name already exists", 400);
  }

  const newPermission = await permissionService.createPermission({ name });

  res.status(201).json(newPermission);
};

export const updatePermission = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;

  const updatedPermission = await permissionService.updatePermission(Number(id), { name });

  if (!updatedPermission) {
    throw new AppError(`Permission with ID ${id} not found`, 404);
  }

  res.json(updatedPermission);
};

export const deletePermission = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await permissionService.deletePermission(Number(id));

  if (!deleted) {
    throw new AppError(`Permission with ID ${id} not found`, 404);
  }

  res.status(204).send();
};