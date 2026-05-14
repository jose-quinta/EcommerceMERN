import { Router } from "express";
import { login, register, refreshToken, logout } from "../controllers/auth.controller.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import LoginSchema, { RegisterSchema, RefreshTokenSchema } from "../schemas/auth.schema.js";
import { authRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.post("/login", authRateLimit, validateBody(LoginSchema), login);
router.post("/register", authRateLimit, validateBody(RegisterSchema), register);
router.post("/refresh-token", authRateLimit, validateBody(RefreshTokenSchema), refreshToken);
router.post("/logout", authRateLimit, validateBody(RefreshTokenSchema), logout);

export default router;