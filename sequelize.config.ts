import { Sequelize } from "sequelize-typescript";
import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default new Sequelize({
  dialect: "mysql",
  database: process.env.DB_NAME || "tienda",
  username: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  logging: process.env.NODE_ENV === "development" ? console.log : false,
  models: [path.join(__dirname, "..", "src", "models")],
  dialectOptions: {
    dateStrings: true,
    typeCast: true,
  },
  timezone: "+00:00",
});