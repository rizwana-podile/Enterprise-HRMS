import rateLimit from "express-rate-limit";
import { Config } from "../config/index.js";

export const globalRateLimiter = rateLimit({
  windowMs: Config.rateLimit.windowMs,
  max: Config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: "Too many requests from this client. Please try again later.",
      statusCode: 429,
    },
  },
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50, // 50 attempts per 15 min
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      message: "Too many authentication attempts. Please try again later.",
      statusCode: 429,
    },
  },
});
