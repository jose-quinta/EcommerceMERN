import { Request, Response } from "express";
import data from "../data/index.js";

export const healthCheck = async (req: Request, res: Response): Promise<void> => {
  try {
    await data.sequelize.authenticate();
    
    res.status(200).json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: {
        status: "connected",
        dialect: data.sequelize.options.dialect,
      },
      memory: {
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
        unit: "MB",
      },
    });
  } catch {
    res.status(503).json({
      status: "unhealthy",
      timestamp: new Date().toISOString(),
      database: {
        status: "disconnected",
      },
    });
  }
};

export const readiness = async (req: Request, res: Response): Promise<void> => {
  try {
    await data.sequelize.authenticate();
    res.status(200).json({ status: "ready" });
  } catch {
    res.status(503).json({ status: "not ready" });
  }
};