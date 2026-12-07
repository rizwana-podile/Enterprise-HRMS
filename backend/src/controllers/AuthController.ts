import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/AuthService.js";
import { ApiError } from "../middleware/errorHandler.js";
import { UserRole } from "../config/index.js";

export class AuthController {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password, role, organizationId, employeeId } = req.body;
      if (typeof email !== "string" || !email.trim() || typeof password !== "string" || password.length < 8) {
        throw ApiError.badRequest("Valid email and a password of at least 8 characters are required");
      }
      const safeRole = role === UserRole.CANDIDATE ? UserRole.CANDIDATE : UserRole.EMPLOYEE;
      const result = await AuthService.register({ email: email.trim(), password, role: safeRole, organizationId, employeeId });
      res.status(201).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
        throw ApiError.badRequest("Email and password are required");
      }
      const ip = req.ip || req.socket.remoteAddress;
      const ua = req.headers["user-agent"];
      const result = await AuthService.login(email.trim(), password, ip, ua);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async refresh(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) {
        throw ApiError.badRequest("Refresh token is required");
      }
      const result = await AuthService.refresh(refreshToken);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async me(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.status(200).json({ success: true, data: req.user });
    } catch (err) {
      next(err);
    }
  }

  public static async changePassword(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { currentPassword, newPassword } = req.body;
      if (typeof currentPassword !== "string" || !currentPassword || typeof newPassword !== "string" || newPassword.length < 8) {
        throw ApiError.badRequest("Current password and a new password of at least 8 characters are required");
      }
      await AuthService.changePassword(req.user!.userId, currentPassword, newPassword);
      res.status(200).json({ success: true, message: "Password updated successfully" });
    } catch (err) {
      next(err);
    }
  }

  public static async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      res.status(200).json({ success: true, message: "Logged out successfully" });
    } catch (err) {
      next(err);
    }
  }
}
