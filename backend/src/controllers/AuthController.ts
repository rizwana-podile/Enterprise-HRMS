import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/AuthService.js";
import { ApiError } from "../middleware/errorHandler.js";
import { UserRole } from "../config/index.js";

const SELF_REGISTER_ROLES = new Set<string>([UserRole.EMPLOYEE, UserRole.CANDIDATE]);

export class AuthController {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password, role = UserRole.CANDIDATE, organizationId, employeeId } = req.body;
      if (!email || !password) {
        throw ApiError.badRequest("Email and password are required");
      }
      if (!SELF_REGISTER_ROLES.has(role)) {
        throw ApiError.forbidden("Self-registration is restricted to EMPLOYEE or CANDIDATE roles");
      }
      const result = await AuthService.register({ email, password, role, organizationId, employeeId });
      res.status(201).json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        throw ApiError.badRequest("Email and password are required");
      }
      const ip = req.ip || req.socket.remoteAddress;
      const ua = req.headers["user-agent"];
      const result = await AuthService.login(email, password, ip, ua);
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
      if (!currentPassword || !newPassword) {
        throw ApiError.badRequest("Current password and new password are required");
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
