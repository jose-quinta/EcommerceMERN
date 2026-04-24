import { Router } from "express";
import testRoute from "./test.route.js";
import healthRoute from "./health.route.js";
import authRoute from "./auth.route.js";
import userRoute from "./user.route.js";
import customerRoute from "./customer.route.js";
import addressRoute from "./address.route.js";
import cartRoute from "./cart.route.js";
import cartitemRoute from "./cartitem.route.js";
import orderRoute from "./order.route.js";
import orderitemRoute from "./orderitem.route.js";
import paymentRoute from "./payment.route.js";
import roleRoute from "./role.route.js";
import permissionRoute from "./permission.route.js";
import categoryRoutes from "./category.route.js";
import subCategoryRoutes from "./subcategory.route.js";
import subCategoryItemRoutes from "./subcategoryitem.route.js";
import { apiRateLimit } from "../middlewares/rate.limit.middleware.js";

const router = Router();

router.use("/api/test", testRoute);
router.use("/", healthRoute);
router.use("/api/auth", authRoute);
router.use("/api/users", userRoute);
router.use("/api/customers", customerRoute);
router.use("/api/addresses", addressRoute);
router.use("/api/carts", cartRoute);
router.use("/api/cart-items", cartitemRoute);
router.use("/api/orders", orderRoute);
router.use("/api/order-items", orderitemRoute);
router.use("/api/payments", paymentRoute);
router.use("/api/roles", roleRoute);
router.use("/api/permissions", permissionRoute);
router.use("/api/categories", apiRateLimit, categoryRoutes);
router.use("/api/subcategories", apiRateLimit, subCategoryRoutes);
router.use("/api/products", apiRateLimit, subCategoryItemRoutes);

export default router;