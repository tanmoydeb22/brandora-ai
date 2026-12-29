import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { RowDataPacket } from "mysql2/promise";
import { env, serviceStatus } from "../config/env.js";
import { queryRows } from "../config/db.js";
import { AppError } from "../utils/appError.js";

interface JwtPayload {
  sub: string;
  email: string;
}

interface UserAuthRow extends RowDataPacket {
  id: string;
  email: string;
  full_name: string;
}

/**
 * Verifies the signed Bearer JWT and confirms the user exists in MySQL.
 * Never trusts user_id sent in request bodies or query parameters.
 */
export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    if (!serviceStatus.jwtConfigured) {
      throw new AppError(
        "JWT_SECRET is not configured on the server. Set JWT_SECRET in server/.env.",
        503,
        "AUTH_NOT_CONFIGURED"
      );
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Authentication required. Missing Bearer token.", 401, "UNAUTHORIZED");
    }

    const token = authHeader.slice("Bearer ".length).trim();
    if (!token) {
      throw new AppError("Authentication token is empty.", 401, "UNAUTHORIZED");
    }

    let decoded: JwtPayload;
    try {
      decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    } catch {
      throw new AppError("Invalid or expired authentication token.", 401, "INVALID_TOKEN");
    }

    if (!decoded.sub) {
      throw new AppError("Malformed authentication token.", 401, "INVALID_TOKEN");
    }

    const rows = await queryRows<UserAuthRow[]>(
      "SELECT id, email, full_name FROM users WHERE id = ? LIMIT 1",
      [decoded.sub]
    );
    const userRow = rows[0];
    if (!userRow) {
      throw new AppError("User account no longer exists.", 401, "UNAUTHORIZED");
    }

    req.user = {
      id: userRow.id,
      email: userRow.email,
      fullName: userRow.full_name,
    };

    next();
  } catch (err) {
    next(err);
  }
}
