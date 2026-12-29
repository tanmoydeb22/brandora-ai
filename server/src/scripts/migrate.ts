import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { env } from "../config/env.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationPath = path.resolve(
  __dirname,
  "../../../database/migrations/001_initial_schema.sql"
);

async function runMigration() {
  const safeDbName = env.DB_NAME.replace(/[^a-zA-Z0-9_]/g, "");
  if (!safeDbName) {
    throw new Error("Invalid DB_NAME in server/.env");
  }

  console.log(`Connecting to MySQL at ${env.DB_HOST}:${env.DB_PORT} as '${env.DB_USER}'...`);

  const connection = await mysql.createConnection({
    host: env.DB_HOST,
    port: env.DB_PORT,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    multipleStatements: true,
    charset: "utf8mb4",
    allowPublicKeyRetrieval: env.DB_HOST === "localhost" || env.DB_HOST === "127.0.0.1",
  });

  try {
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
    await connection.query(`USE \`${safeDbName}\`;`);

    const sql = await fs.readFile(migrationPath, "utf-8");
    await connection.query(sql);

    console.log(`Migration succeeded: database '${safeDbName}' and all tables are ready.`);
  } finally {
    await connection.end();
  }
}

runMigration().catch((err) => {
  console.error("MySQL migration failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
