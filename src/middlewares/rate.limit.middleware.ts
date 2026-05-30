import { Request, Response, NextFunction } from "express";
import AppError from "../errors/app.error.js";

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

const store: RateLimitStore = {};

const DEFAULT_WINDOW_MS = 15 * 60 * 1000;
const DEFAULT_MAX_REQUESTS = 100;

export interface RateLimitOptions {
  windowMs?: number;
  maxRequests?: number;
  message?: string;
  keyGenerator?: (req: Request) => string;
}

export const rateLimit = (options: RateLimitOptions = {}) => {
  const {
    windowMs = DEFAULT_WINDOW_MS,
    maxRequests = DEFAULT_MAX_REQUESTS,
    message = "Too many requests, please try again later",
    keyGenerator = (req: Request) => {
      return req.ip || req.socket.remoteAddress || "unknown";
    },
  } = options;

  return (req: Request, res: Response, next: NextFunction): void => {
    const key = keyGenerator(req);
    const now = Date.now();

    if (!store[key] || store[key].resetTime < now) {
      store[key] = {
        count: 1,
        resetTime: now + windowMs,
      };
      return next();
    }

    store[key].count++;

    if (store[key].count > maxRequests) {
      const retryAfter = Math.ceil((store[key].resetTime - now) / 1000);
      res.setHeader("Retry-After", retryAfter.toString());
      res.setHeader("X-RateLimit-Limit", maxRequests.toString());
      res.setHeader("X-RateLimit-Remaining", "0");
      res.setHeader("X-RateLimit-Reset", store[key].resetTime.toString());
      throw AppError.tooManyRequests(message);
    }

    res.setHeader("X-RateLimit-Limit", maxRequests.toString());
    res.setHeader("X-RateLimit-Remaining", (maxRequests - store[key]!.count).toString());
    res.setHeader("X-RateLimit-Reset", store[key].resetTime.toString());

    next();
  };
};

const isDev = process.env.NODE_ENV === "development";

const strictRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  maxRequests: isDev ? 1000 : 5,
  message: "Too many authentication attempts, please try again later",
});

const apiRateLimit = rateLimit({
  windowMs: 60 * 1000,
  maxRequests: isDev ? 1000 : 60,
  message: "Too many API requests, please slow down",
});

const authRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  maxRequests: isDev ? 1000 : 60,
  message: "Too many authentication requests from this IP",
});

export { strictRateLimit, apiRateLimit, authRateLimit };

setInterval(() => {
  const now = Date.now();
  Object.keys(store).forEach((key) => {
    if (store[key]!.resetTime < now) {
      delete store[key];
    }
  });
}, 60 * 1000);