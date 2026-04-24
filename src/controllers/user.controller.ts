import { Request, Response } from "express";
import UserService from "../services/user.service";
import AppError from "../errors/app.error";

const userService = new UserService();

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsers();
    res.json(users);
  } catch (error) {
    throw new AppError("Error fetching users", 500);
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(Number(id));

    if (!user) {
      throw new AppError(`User with ID ${id} not found`, 404);
    }

    res.json(user);
  } catch (error) {
    throw new AppError("Error fetching user", 500);
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { username, password, roleId } = req.body;

    const exists = await userService.userExists(username);
    if (exists) {
      throw new AppError("Username already exists", 400);
    }

    const newUser = await userService.createUser({ username, password, roleId });

    res.status(201).json(newUser);
  } catch (error) {
    throw new AppError("Error creating user", 500);
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { username, password, roleId } = req.body;

    const updatedUser = await userService.updateUser(Number(id), { username, password, roleId });

    if (!updatedUser) {
      throw new AppError(`User with ID ${id} not found`, 404);
    }

    res.json(updatedUser);
  } catch (error) {
    throw new AppError("Error updating user", 500);
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await userService.deleteUser(Number(id));

    if (!deleted) {
      throw new AppError(`User with ID ${id} not found`, 404);
    }

    res.status(204).send();
  } catch (error) {
    throw new AppError("Error deleting user", 500);
  }
};