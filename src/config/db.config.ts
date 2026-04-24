import {
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_DIALECT,
  NODE_ENV,
} from "../bootstrap.js";

const db = {
  development: {
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    host: DB_HOST,
    dialect: DB_DIALECT,
    define: {
      charset: "utf8mb4",
      collate: "utf8mb4_bin",
      timestamps: true,
      underscored: true,
    },
    timezone: "-03:00",
    logging: NODE_ENV === "development" ? console.log : false,
  },
  test: {
    username: DB_USER,
    password: DB_PASSWORD,
    database: `${DB_NAME}_test`,
    host: DB_HOST,
    dialect: DB_DIALECT,
    define: {
      charset: "utf8mb4",
      collate: "utf8mb4_bin",
      timestamps: true,
      underscored: true,
    },
    timezone: "-03:00",
    logging: false,
  },
  production: {
    username: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    host: DB_HOST,
    dialect: DB_DIALECT,
    define: {
      charset: "utf8mb4",
      collate: "utf8mb4_bin",
      timestamps: true,
      underscored: true,
    },
    timezone: "-03:00",
    logging: false,
  },
};

export default db[NODE_ENV] ?? db.development;