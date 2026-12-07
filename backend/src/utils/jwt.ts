import jwt from "jsonwebtoken";
import { Config, UserRole } from "../config/index.js";

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  organizationId?: string;
  employeeId?: string;
}

export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, Config.jwt.secret, {
    expiresIn: Config.jwt.expiresIn as any,
  });
}

export function generateRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, Config.jwt.refreshSecret, {
    expiresIn: Config.jwt.refreshExpiresIn as any,
  });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, Config.jwt.secret) as TokenPayload;
}

export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, Config.jwt.refreshSecret) as TokenPayload;
}
