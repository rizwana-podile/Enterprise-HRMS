import { Request, Response, NextFunction } from "express";
import { verifyAccessToken, TokenPayload } from "../utils/jwt.js";
import { ApiError } from "./errorHandler.js";
import { User } from "../models/User.js";

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload & { status?: string };
    }
  }
}

export async function authenticate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers?.authorization;
    if (typeof authHeader !== "string") {
      throw ApiError.unauthorized("Authentication token is missing or malformed");
    }
    const parts = authHeader.trim().split(/\s+/);
    if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer" || !parts[1]) {
      throw ApiError.unauthorized("Authentication token is missing or malformed");
    }
    const token = parts[1];
    const payload = verifyAccessToken(token);

    // Verify user is active in DB
    const user = await User.findById(payload.userId).select("status organizationId employeeId role");
    if (!user || user.status !== "ACTIVE") {
      throw ApiError.unauthorized("User account is inactive or not found");
    }

    req.user = {
      ...payload,
      organizationId: user.organizationId?.toString() || payload.organizationId,
      employeeId: user.employeeId?.toString() || payload.employeeId,
      role: user.role,
      status: user.status,
    };

    next();
  } catch (error: any) {
    if (error.name === "TokenExpiredError") {
      next(ApiError.unauthorized("Access token has expired"));
    } else if (error.name === "JsonWebTokenError") {
      next(ApiError.unauthorized("Invalid access token"));
    } else {
      next(error);
    }
  }
}
