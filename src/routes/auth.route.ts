import { Router } from "express";
import { login, register, refreshToken, logout, getMyPermissions } from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/schema.middleware.js";
import LoginSchema, { RegisterSchema, RefreshTokenSchema } from "../schemas/auth.schema.js";
import { authRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.post("/login", authRateLimit, validateBody(LoginSchema), login);
router.post("/register", authRateLimit, validateBody(RegisterSchema), register);
router.post("/refresh-token", authRateLimit, validateBody(RefreshTokenSchema), refreshToken);
router.post("/logout", authRateLimit, validateBody(RefreshTokenSchema), logout);
router.get("/me/permissions", authenticate, getMyPermissions);

export default router;