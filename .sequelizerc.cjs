const { config } = require("dotenv");
const path = require("path");

config();

module.exports = {
  config: path.join(__dirname, "config", "config.json"),
  "config-path": path.join(__dirname, "config", "config.json"),
  "models-path": path.join(__dirname, "src", "models"),
  "seeders-path": path.join(__dirname, "src", "seeders"),
  "migrations-path": path.join(__dirname, "src", "migrations"),
};