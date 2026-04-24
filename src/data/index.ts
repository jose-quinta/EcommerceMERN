import { Sequelize } from "sequelize-typescript";

import db from "../config/db.config.js";

import Category from "../models/category.model.js";
import SubCategory from "../models/subcategory.model.js";
import SubCategoryItem from "../models/subcategoryitem.model.js";
import Order from "../models/order.model.js";
import OrderItem from "../models/orderitem.model.js";
import Payment from "../models/payment.model.js";
import Cart from "../models/cart.model.js";
import CartItem from "../models/cartitem.model.js";
import User from "../models/auth/user.model.js";
import Customer from "../models/auth/customer.model.js";
import Address from "../models/auth/address.model.js";
import Role from "../models/auth/role.model.js";
import Permission from "../models/auth/permission.model.js";
import RolePermission from "../models/auth/role.permission.model.js";
import UserRole from "../models/auth/user.role.model.js";
import Token from "../models/auth/token.model.js";

const sequelize = new Sequelize(db);

sequelize.addModels([
  Category,
  SubCategory,
  SubCategoryItem,
  Order,
  OrderItem,
  Payment,
  Cart,
  CartItem,
  User,
  Customer,
  Address,
  Role,
  Permission,
  RolePermission,
  UserRole,
  Token,
]);

const data = {
  sequelize,
  models: {
    Category,
    SubCategory,
    SubCategoryItem,
    Order,
    OrderItem,
    Payment,
    Cart,
    CartItem,
    User,
    Customer,
    Address,
    Role,
    Permission,
    RolePermission,
    UserRole,
    Token,
  },
};

export default data;