import { config } from "dotenv";
config();

// server port
export const PORT = Number(process.env.PORT) || 3000;
export const NODE_ENV = (process.env.NODE_ENV || "development") as "development" | "production" | "test";
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";

// database connection string
export const DB_NAME = process.env.DB_NAME || "tienda";
export const DB_USER = process.env.DB_USER || "root";
export const DB_PASSWORD = process.env.DB_PASSWORD || "";
export const DB_HOST = process.env.DB_HOST || "localhost";
export const DB_PORT = Number(process.env.DB_PORT) || 3306;
export const DB_DIALECT = (process.env.DB_DIALECT || "mysql") as "mysql" | "postgres" | "sqlite" | "mssql";

// JWT secret key
export const ACCESS_TOKEN_SECRET = String(process.env.ACCESS_TOKEN_SECRET || "default-secret-change-me");
export const ACCESS_TOKEN_EXPIRATION = String(process.env.ACCESS_TOKEN_EXPIRATION || "15m");
export const REFRESH_TOKEN_SECRET = String(process.env.REFRESH_TOKEN_SECRET || "default-refresh-secret-change-me");
export const REFRESH_TOKEN_EXPIRATION = String(process.env.REFRESH_TOKEN_EXPIRATION || "7d");

// logging
export const LOG_LEVEL = (process.env.LOG_LEVEL || "info") as "trace" | "debug" | "info" | "warn" | "error" | "fatal";

// Stripe
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || "";
export const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || "";