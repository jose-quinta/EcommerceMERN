import { Request, Response } from "express";
import RoleService from "../services/role.service";
import AppError from "../errors/app.error";

const roleService = new RoleService();

export const getRoles = async (req: Request, res: Response) => {
  const roles = await roleService.getRoles();
  res.json(roles);
};

export const getRoleById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const role = await roleService.getRoleById(Number(id));

  if (!role) {
    throw new AppError(`Role with ID ${id} not found`, 404);
  }

  res.json(role);
};

export const createRole = async (req: Request, res: Response) => {
  const { name } = req.body;

  const exists = await roleService.getRoleByName(name);
  if (exists) {
    throw new AppError("Role with the same name already exists", 400);
  }

  const newRole = await roleService.createRole({ name });

  res.status(201).json(newRole);
};

export const updateRole = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;

  const updatedRole = await roleService.updateRole(Number(id), { name });

  if (!updatedRole) {
    throw new AppError(`Role with ID ${id} not found`, 404);
  }

  res.json(updatedRole);
};

export const deleteRole = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await roleService.deleteRole(Number(id));

  if (!deleted) {
    throw new AppError(`Role with ID ${id} not found`, 404);
  }

  res.status(204).send();
};

export const getRolePermissions = async (req: Request, res: Response) => {
  const { id } = req.params;
  const permissions = await roleService.getRolePermissions(Number(id));
  res.json(permissions);
};

export const setRolePermissions = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { permissionIds } = req.body;

  if (!Array.isArray(permissionIds)) {
    throw new AppError("permissionIds must be an array", 400);
  }

  await roleService.setRolePermissions(Number(id), permissionIds);
  res.json({ message: "Permissions updated successfully" });
};