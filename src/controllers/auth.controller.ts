import { Request, Response } from "express";
import AuthService from "../services/auth.service";
import UserService from "../services/user.service";
import AppError from "../errors/app.error";

const authService = new AuthService();
const userService = new UserService();

export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const result = await authService.login(username, password);

    if (!result) {
      throw new AppError("Invalid username or password", 401);
    }

    res.json(result);
  } catch (error) {
    throw new AppError("Error during login", 500);
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const exists = await userService.userExists(username);
    if (exists) {
      throw new AppError("Username already exists", 400);
    }

    const newUser = await userService.createUser({ username, password });

    res.status(201).json({ id: newUser.id, username: newUser.username });
  } catch (error) {
    throw new AppError("Error during registration", 500);
  }
};

export const refreshToken = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    const result = await authService.refreshToken(refreshToken);

    if (!result) {
      throw new AppError("Invalid or expired refresh token", 401);
    }

    res.json(result);
  } catch (error) {
    throw new AppError("Error refreshing token", 500);
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    const result = await authService.logout(refreshToken);

    if (!result) {
      throw new AppError("Invalid refresh token", 400);
    }

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    throw new AppError("Error during logout", 500);
  }
};