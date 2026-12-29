import type { NextFunction, Request, Response } from "express";
import * as authService from "../services/auth.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

export async function signUpHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.signUp(req.body.fullName, req.body.email, req.body.password);
    sendSuccess(res, result, 201);
  } catch (err) {
    next(err);
  }
}

export async function signInHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.signIn(req.body.email, req.body.password);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

export async function meHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authService.getCurrentUser(req.user!.id);
    sendSuccess(res, user);
  } catch (err) {
    next(err);
  }
}

export async function forgotPasswordHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.requestPasswordReset(req.body.email);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

export async function resetPasswordHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.resetPassword(req.body.token, req.body.password);
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

export async function changePasswordHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.changePassword(
      req.user!.id,
      req.body.currentPassword,
      req.body.newPassword
    );
    sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}
