import { Request, Response } from "express";
import UserService from "../services/user.service";
import AppError from "../errors/app.error";

const userService = new UserService();

export const getUsers = async (req: Request, res: Response) => {
  const users = await userService.getUsers();
  res.json(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await userService.getUserById(Number(id));

  if (!user) {
    throw new AppError(`User with ID ${id} not found`, 404);
  }

  res.json(user);
};

export const createUser = async (req: Request, res: Response) => {
  const { username, password, roleId } = req.body;

  const exists = await userService.userExists(username);
  if (exists) {
    throw new AppError("Username already exists", 400);
  }

  const newUser = await userService.createUser({ username, password, roleId });

  res.status(201).json(newUser);
};

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username, password, roleId } = req.body;

  const updatedUser = await userService.updateUser(Number(id), { username, password, roleId });

  if (!updatedUser) {
    throw new AppError(`User with ID ${id} not found`, 404);
  }

  res.json(updatedUser);
};

export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await userService.deleteUser(Number(id));

  if (!deleted) {
    throw new AppError(`User with ID ${id} not found`, 404);
  }

  res.status(204).send();
};