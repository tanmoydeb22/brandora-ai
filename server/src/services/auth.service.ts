import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { RowDataPacket } from "mysql2/promise";
import { env, serviceStatus } from "../config/env.js";
import { pool, queryRows } from "../config/db.js";
import { AppError } from "../utils/appError.js";
import { mapProfileRow } from "../utils/mappers.js";
import { logger } from "../utils/logger.js";

interface UserRow extends RowDataPacket {
  id: string;
  full_name: string;
  email: string;
  password_hash: string;
  preferences: unknown;
  created_at: Date | string;
  updated_at: Date | string;
}

interface ResetTokenRow extends RowDataPacket {
  id: string;
  user_id: string;
  expires_at: Date | string;
  used_at: Date | string | null;
}

function signAccessToken(userId: string, email: string): string {
  if (!serviceStatus.jwtConfigured) {
    throw new AppError("JWT_SECRET is not configured on the server.", 503, "AUTH_NOT_CONFIGURED");
  }
  return jwt.sign({ sub: userId, email }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });
}

export async function signUp(fullName: string, email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();

  const existing = await queryRows<RowDataPacket[]>(
    "SELECT id FROM users WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );
  if (existing.length > 0) {
    throw new AppError(
      "An account with this email address already exists.",
      409,
      "EMAIL_ALREADY_EXISTS"
    );
  }

  const id = crypto.randomUUID();
  const passwordHash = await bcrypt.hash(password, 12);

  await pool.query(
    `INSERT INTO users (id, full_name, email, password_hash, preferences)
     VALUES (?, ?, ?, ?, ?)`,
    [id, fullName.trim(), normalizedEmail, passwordHash, JSON.stringify({})]
  );

  const rows = await queryRows<UserRow[]>(
    "SELECT id, full_name, email, preferences, created_at, updated_at FROM users WHERE id = ? LIMIT 1",
    [id]
  );
  const user = mapProfileRow(rows[0]);
  const token = signAccessToken(user.id, user.email);

  return { token, user };
}

export async function signIn(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const rows = await queryRows<UserRow[]>(
    "SELECT id, full_name, email, password_hash, preferences, created_at, updated_at FROM users WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );

  const row = rows[0];
  if (!row) {
    throw new AppError("Invalid email or password.", 401, "INVALID_CREDENTIALS");
  }

  const isMatch = await bcrypt.compare(password, row.password_hash);
  if (!isMatch) {
    throw new AppError("Invalid email or password.", 401, "INVALID_CREDENTIALS");
  }

  const user = mapProfileRow(row);
  const token = signAccessToken(user.id, user.email);
  return { token, user };
}

export async function getCurrentUser(userId: string) {
  const rows = await queryRows<UserRow[]>(
    "SELECT id, full_name, email, preferences, created_at, updated_at FROM users WHERE id = ? LIMIT 1",
    [userId]
  );
  if (!rows[0]) {
    throw new AppError("User account not found.", 404, "NOT_FOUND");
  }
  return mapProfileRow(rows[0]);
}

export async function requestPasswordReset(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const rows = await queryRows<RowDataPacket[]>(
    "SELECT id, email FROM users WHERE email = ? LIMIT 1",
    [normalizedEmail]
  );

  if (!rows[0]) {
    // Always return generic response to prevent email enumeration
    return {
      message: "If an account exists for that email, a password reset link has been generated.",
    };
  }

  const userId = String(rows[0].id);
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  await pool.query(
    `INSERT INTO password_reset_tokens (id, user_id, token_hash, expires_at)
     VALUES (?, ?, ?, ?)`,
    [crypto.randomUUID(), userId, tokenHash, expiresAt]
  );

  const resetUrl = `${env.CLIENT_URL}/reset-password?token=${rawToken}`;
  logger.info("Password reset requested", {
    email: normalizedEmail,
    expiresAt: expiresAt.toISOString(),
  });

  if (env.NODE_ENV === "development") {
    console.log(`[Brandora AI Dev Password Reset Link]: ${resetUrl}`);
  }

  return {
    message: "If an account exists for that email, a password reset link has been generated.",
    ...(env.NODE_ENV === "development" ? { devResetToken: rawToken } : {}),
  };
}

export async function resetPassword(rawToken: string, newPassword: string) {
  const tokenHash = crypto.createHash("sha256").update(rawToken.trim()).digest("hex");
  const rows = await queryRows<ResetTokenRow[]>(
    `SELECT id, user_id, expires_at, used_at
     FROM password_reset_tokens
     WHERE token_hash = ?
     LIMIT 1`,
    [tokenHash]
  );

  const record = rows[0];
  if (!record || record.used_at !== null || new Date(record.expires_at).getTime() < Date.now()) {
    throw new AppError(
      "This password reset token is invalid or has expired.",
      400,
      "INVALID_RESET_TOKEN"
    );
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await pool.query("UPDATE users SET password_hash = ? WHERE id = ?", [
    passwordHash,
    record.user_id,
  ]);
  await pool.query("UPDATE password_reset_tokens SET used_at = NOW() WHERE id = ?", [record.id]);

  return { updated: true };
}

export async function changePassword(
  userId: string,
  currentPassword: string,
  newPassword: string
) {
  const rows = await queryRows<UserRow[]>(
    "SELECT id, password_hash FROM users WHERE id = ? LIMIT 1",
    [userId]
  );
  const row = rows[0];
  if (!row) {
    throw new AppError("User account not found.", 404, "NOT_FOUND");
  }

  const matches = await bcrypt.compare(currentPassword, row.password_hash);
  if (!matches) {
    throw new AppError("Current password is incorrect.", 400, "INVALID_CURRENT_PASSWORD");
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await pool.query("UPDATE users SET password_hash = ? WHERE id = ?", [passwordHash, userId]);
  return { updated: true };
}
