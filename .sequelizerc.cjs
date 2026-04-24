const { config } = require("dotenv");
const path = require("path");

config();

module.exports = {
  config: path.join(__dirname, "src", "config", "db.config.ts"),
  "config-path": path.join(__dirname, "src", "config", "db.config.ts"),
  "models-path": path.join(__dirname, "src", "models"),
  "seeders-path": path.join(__dirname, "src", "seeders"),
  "migrations-path": path.join(__dirname, "src", "migrations"),
};