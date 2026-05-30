import { Request, Response } from "express";
import AuthService from "../services/auth.service";
import UserService from "../services/user.service";
import RoleService from "../services/role.service";
import AppError from "../errors/app.error";

const authService = new AuthService();
const userService = new UserService();
const roleService = new RoleService();

export const login = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const result = await authService.login(username, password);

  if (!result) {
    throw AppError.unauthorized("Invalid username or password");
  }

  res.json(result);
};

export const register = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const exists = await userService.userExists(username);
  if (exists) {
    throw AppError.conflict("Username already exists");
  }

  const customerRole = await roleService.getRoleByName("customer");
  const roleId = customerRole?.id;

  const newUser = await userService.createUser({ username, password, roleId });

  res.status(201).json({ id: newUser.id, username: newUser.username });
};

export const refreshToken = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  const result = await authService.refreshToken(refreshToken);

  if (!result) {
    throw AppError.unauthorized("Invalid or expired refresh token");
  }

  res.json(result);
};

export const logout = async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  const result = await authService.logout(refreshToken);

  if (!result) {
    throw AppError.badRequest("Invalid refresh token");
  }

  res.json({ message: "Logged out successfully" });
};

export const getMyPermissions = async (req: Request, res: Response) => {
  const roleName = req.user?.role;
  if (!roleName) {
    throw AppError.unauthorized("Authentication required");
  }

  const role = await roleService.getRoleByName(roleName);
  if (!role) {
    res.json([]);
    return;
  }

  const permissions = await roleService.getRolePermissions(role.id);
  res.json(permissions);
};