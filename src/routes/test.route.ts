import { Router, Request, Response } from "express";
import AppError from "../errors/app.error";

const router = Router();

router.get("/hello-world", (req: Request, res: Response) => {
  return res.json({ message: "Hello world!!!" });
});

router.get("/error", (req: Request, res: Response) => {
  try {
    throw new Error("This is a test error");
  } catch (error: any) {
    throw new AppError(error.message, 500);
  }
});

export default router;