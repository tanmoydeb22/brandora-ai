import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(5000),
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  CLIENT_URL: z.string().url().default("http://localhost:5173"),
  GEMINI_API_KEY: z.string().optional().default(""),
  GEMINI_MODEL: z.string().min(1).default("gemini-3.5-flash-lite"),
  DB_HOST: z.string().min(1).default("localhost"),
  DB_PORT: z.coerce.number().int().positive().default(3306),
  DB_USER: z.string().min(1).default("root"),
  DB_PASSWORD: z.string().optional().default(""),
  DB_NAME: z.string().min(1).default("brandora_ai"),
  JWT_SECRET: z.string().optional().default(""),
  JWT_EXPIRES_IN: z.string().min(1).default("7d"),
  MAX_UPLOAD_SIZE_MB: z.coerce.number().positive().max(25).default(5),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid server environment configuration:", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;

export const serviceStatus = {
  mysqlConfigured: Boolean(env.DB_HOST && env.DB_USER && env.DB_NAME),
  jwtConfigured: env.JWT_SECRET.length >= 16,
  geminiConfigured: Boolean(env.GEMINI_API_KEY),
};
