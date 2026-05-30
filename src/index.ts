import express, {
  Request,
  Response,
  ErrorRequestHandler,
  NextFunction,
} from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

import { PORT, NODE_ENV, FRONTEND_URL } from "./bootstrap.js";
import AppError from "./errors/app.error.js";
import routes from "./routes/index.js";
import logger from "./utils/logger.util.js";
import data from "./data/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(
  cors({
    credentials: true,
    origin: FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use((req: Request, _res: Response, next: NextFunction) => {
  if (req.path === "/api/stripe/webhook") {
    let data = "";
    req.on("data", chunk => data += chunk);
    req.on("end", () => {
      (req as any).rawBody = data;
      next();
    });
  } else {
    next();
  }
});

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());
app.use(morgan("combined"));

app.use(routes);

app.use((err: ErrorRequestHandler, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    logger.warn({
      err,
      path: req.path,
      method: req.method,
      statusCode: err.statusCode,
    }, err.message);

    res.status(err.statusCode).json(err.toJSON());
    return;
  }

  logger.error({
    err,
    path: req.path,
    method: req.method,
  }, "Unhandled error");

  const message = process.env.NODE_ENV === "production"
    ? "Internal server error"
    : err instanceof Error ? err.message : String(err);

  res.status(500).json({
    name: "InternalServerError",
    message,
    statusCode: 500,
    errorCode: "INTERNAL_SERVER_ERROR",
    timestamp: new Date().toISOString(),
  });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({
    name: "NotFound",
    message: `Route ${req.method} ${req.path} not found`,
    statusCode: 404,
    errorCode: "ROUTE_NOT_FOUND",
    timestamp: new Date().toISOString(),
  });
});

if (NODE_ENV === "production") {
  const clientDist = join(__dirname, "..", "client", "dist");
  app.use(express.static(clientDist));

  app.get("*", (req: Request, res: Response) => {
    res.sendFile(join(clientDist, "index.html"));
  });
}

const main = async (): Promise<void> => {
  try {
    await data.sequelize.authenticate();
    logger.info("Database connection established successfully");

    await data.sequelize.sync({ alter: true });
    logger.info("Database synchronized successfully");

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
      logger.info(`Environment: ${NODE_ENV}`);
    });
  } catch (error) {
    logger.fatal({ error }, "Failed to start server");
    process.exit(1);
  }
};

main();