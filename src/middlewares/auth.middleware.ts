import { Request, Response, NextFunction } from "express";
import jwt  from "jsonwebtoken";
import AppError from "../errors/app.error.js";
import auth from "../config/auth.config.js";

export interface AuthenticatedUser {
  id: number;
  username: string;
  role: string;
  tokenVersion?: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}

const getSecret = (): string => {
  return auth.accessTokenSecret;
};

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw AppError.unauthorized("Authorization header is required");
  }

  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    throw AppError.unauthorized("Invalid authorization header format. Use: Bearer <token>");
  }

  const token = parts[1];
  const secret = getSecret();

  try {
    const decoded = jwt.verify(token, secret);
    const payload = decoded as unknown as AuthenticatedUser;

    if (!payload.id || !payload.username || !payload.role) {
      throw AppError.unauthorized("Invalid token payload");
    }

    req.user = payload;
    next();
  } catch (err) {
    if (err instanceof AppError) throw err;
    throw AppError.unauthorized("Invalid or expired access token");
  }
};

export const optionalAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return next();
  }

  const parts = authHeader.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return next();
  }

  const token = parts[1];
  const secret = getSecret();

  try {
    const decoded = jwt.verify(token, secret);
    const payload = decoded as unknown as AuthenticatedUser;
    req.user = payload;
  } catch {
    // Token inválido pero es opcional, continuamos
  }

  next();
};

export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw AppError.unauthorized("Authentication required");
    }

    const allowed = roles.includes(req.user.role) || (roles.includes("admin") && req.user.role === "superadmin");

    if (!allowed) {
      throw AppError.forbidden("You don't have permission to access this resource");
    }

    next();
  };
};