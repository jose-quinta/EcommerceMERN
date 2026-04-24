import { Router } from "express";
import { login, register, refreshToken, logout } from "../controllers/auth.controller.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import LoginSchema, { RefreshTokenSchema } from "../schemas/auth.schema.js";
import { authRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.post("/login", authRateLimit, validateBody(LoginSchema), login);
router.post("/register", authRateLimit, validateBody(LoginSchema), register);
router.post("/refresh-token", validateBody(RefreshTokenSchema), refreshToken);
router.post("/logout", validateBody(RefreshTokenSchema), logout);

export default router;