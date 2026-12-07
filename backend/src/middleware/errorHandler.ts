import { Request, Response, NextFunction } from "express";
import { Logger } from "../utils/logger.js";

export class ApiError extends Error {
  public statusCode: number;
  public details?: any;

  constructor(statusCode: number, message: string, details?: any) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  public static badRequest(message = "Bad Request", details?: any) {
    return new ApiError(400, message, details);
  }

  public static unauthorized(message = "Unauthorized access") {
    return new ApiError(401, message);
  }

  public static forbidden(message = "Forbidden: Insufficient privileges") {
    return new ApiError(403, message);
  }

  public static notFound(message = "Resource not found") {
    return new ApiError(404, message);
  }

  public static conflict(message = "Resource conflict") {
    return new ApiError(409, message);
  }

  public static unprocessable(message = "Unprocessable entity", details?: any) {
    return new ApiError(422, message, details);
  }

  public static internal(message = "Internal Server Error") {
    return new ApiError(500, message);
  }
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void {
  Logger.error(`[${req.method}] ${req.url} - Error: ${err.message}`, {
    stack: process.env.NODE_ENV !== "production" ? err.stack : undefined,
  });

  if (err instanceof ApiError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        message: err.message,
        statusCode: err.statusCode,
        details: err.details,
      },
    });
    return;
  }

  // Malformed JSON request body
  if (err instanceof SyntaxError && (err as any).status === 400 && "body" in err) {
    res.status(400).json({
      success: false,
      error: {
        message: "Invalid JSON payload in request body",
        statusCode: 400,
      },
    });
    return;
  }

  // Mongoose invalid ObjectId / CastError
  if (err.name === "CastError") {
    res.status(400).json({
      success: false,
      error: {
        message: `Invalid value for ${err.path || "identifier"}`,
        statusCode: 400,
      },
    });
    return;
  }

  // Multer upload errors
  if (err.name === "MulterError") {
    const statusCode = err.code === "LIMIT_FILE_SIZE" ? 413 : 400;
    res.status(statusCode).json({
      success: false,
      error: {
        message: err.message || "File upload error",
        statusCode,
      },
    });
    return;
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    res.status(409).json({
      success: false,
      error: {
        message: `Duplicate entry detected for ${field}`,
        statusCode: 409,
      },
    });
    return;
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors || {}).map((e: any) => e.message);
    res.status(422).json({
      success: false,
      error: {
        message: "Database validation failed",
        statusCode: 422,
        details,
      },
    });
    return;
  }

  res.status(500).json({
    success: false,
    error: {
      message: "An internal server error occurred",
      statusCode: 500,
    },
  });
}
