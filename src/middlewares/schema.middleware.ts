import { NextFunction, Request, Response } from "express";
import { ZodSchema, ZodError, ZodIssue } from "zod";
import AppError from "../errors/app.error";

type ValidationTarget = "body" | "query" | "params";

interface ValidationOptions {
  target?: ValidationTarget;
  stripUnknown?: boolean;
}

export const validateSchema = (
  schema: ZodSchema,
  options: ValidationOptions = {}
) => {
  const { target = "body", stripUnknown = true } = options;

  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = req[target];

      const validated = schema.parse(data);

      if (target === "body") {
        req.body = validated;
      }
      if (target === "query") {
        req.query = validated as typeof req.query;
      }
      if (target === "params") {
        req.params = validated as typeof req.params;
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: { field: string; message: string }[] = error.issues.map((issue: ZodIssue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }));

        res.status(400).json({
          name: "ValidationError",
          message: "Validation failed",
          statusCode: 400,
          errorCode: "VALIDATION_ERROR",
          timestamp: new Date().toISOString(),
          metadata: { errors },
        });
        return;
      }

      next(new AppError("Validation error", 500));
    }
  };
};

export const validateBody = (schema: ZodSchema) =>
  validateSchema(schema, { target: "body" });

export const validateQuery = (schema: ZodSchema) =>
  validateSchema(schema, { target: "query", stripUnknown: false });

export const validateParams = (schema: ZodSchema) =>
  validateSchema(schema, { target: "params", stripUnknown: false });