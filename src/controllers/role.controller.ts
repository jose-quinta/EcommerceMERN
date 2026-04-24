import { Request, Response } from "express";
import RoleService from "../services/role.service";
import AppError from "../errors/app.error";

const roleService = new RoleService();

export const getRoles = async (req: Request, res: Response) => {
  try {
    const roles = await roleService.getRoles();
    res.json(roles);
  } catch (error) {
    throw new AppError("Error fetching roles", 500);
  }
};

export const getRoleById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const role = await roleService.getRoleById(Number(id));

    if (!role) {
      throw new AppError(`Role with ID ${id} not found`, 404);
    }

    res.json(role);
  } catch (error) {
    throw new AppError("Error fetching role", 500);
  }
};

export const createRole = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    const exists = await roleService.getRoleByName(name);
    if (exists) {
      throw new AppError("Role with the same name already exists", 400);
    }

    const newRole = await roleService.createRole({ name });

    res.status(201).json(newRole);
  } catch (error) {
    throw new AppError("Error creating role", 500);
  }
};

export const updateRole = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updatedRole = await roleService.updateRole(Number(id), { name });

    if (!updatedRole) {
      throw new AppError(`Role with ID ${id} not found`, 404);
    }

    res.json(updatedRole);
  } catch (error) {
    throw new AppError("Error updating role", 500);
  }
};

export const deleteRole = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await roleService.deleteRole(Number(id));

    if (!deleted) {
      throw new AppError(`Role with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting role", 500);
  }
};