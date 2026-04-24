import { Router, Request, Response } from "express";
import AppError from "../errors/app.error";

const router = Router();

router.get("/hello-world", (req: Request, res: Response) => {
  try {
    return res.json({ message: "Hello world!!!", });
  } catch (error: any) {
     throw new AppError(error.message, 404);
  }
});

router.get("/error", (req: Request, res: Response) => {
  try {
    throw new Error("This is a test error");
  } catch (error: any) {
    throw new AppError(error.message, 500);
  }
});

export default router;