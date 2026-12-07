import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import mongoose from "mongoose";
import { Config } from "./config/index.js";
import { globalRateLimiter } from "./middleware/rateLimiter.js";
import { errorHandler, ApiError } from "./middleware/errorHandler.js";

// Routes
import authRoutes from "./routes/auth.routes.js";
import organizationRoutes from "./routes/organization.routes.js";
import branchRoutes from "./routes/branch.routes.js";
import departmentRoutes from "./routes/department.routes.js";
import teamRoutes from "./routes/team.routes.js";
import designationRoutes from "./routes/designation.routes.js";
import employeeRoutes from "./routes/employee.routes.js";
import recruitmentRoutes from "./routes/recruitment.routes.js";
import onboardingRoutes from "./routes/onboarding.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import leaveRoutes from "./routes/leave.routes.js";
import shiftRoutes from "./routes/shift.routes.js";
import payrollRoutes from "./routes/payroll.routes.js";
import performanceRoutes from "./routes/performance.routes.js";
import trainingRoutes from "./routes/training.routes.js";
import assetRoutes from "./routes/asset.routes.js";
import expenseRoutes from "./routes/expense.routes.js";
import travelRoutes from "./routes/travel.routes.js";
import documentRoutes from "./routes/document.routes.js";
import helpdeskRoutes from "./routes/helpdesk.routes.js";
import announcementRoutes from "./routes/announcement.routes.js";
import policyRoutes from "./routes/policy.routes.js";
import notificationRoutes from "./routes/notification.routes.js";
import auditRoutes from "./routes/audit.routes.js";
import reportRoutes from "./routes/report.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import uploadRoutes from "./routes/upload.routes.js";

const app: Application = express();

export function isAllowedCorsOrigin(origin?: string): boolean {
  if (!origin) return true;
  if (Config.corsOrigins.includes(origin)) return true;
  if (Config.nodeEnv !== "production") {
    try {
      const parsed = new URL(origin);
      if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
        return true;
      }
    } catch {
      return false;
    }
  }
  return false;
}

// Security & Middlewares
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedCorsOrigin(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origin not allowed by CORS policy"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Serve static uploads
app.use("/uploads", express.static(path.resolve(__dirname, "../../uploads")));

// Global rate limiter
app.use(Config.apiPrefix, globalRateLimiter);

// Health check endpoint
app.get(`${Config.apiPrefix}/health`, (req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    databaseState: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    version: "1.0.0",
    service: "Enterprise HRMS Backend API",
  });
});

// API Module Routes
app.use(`${Config.apiPrefix}/auth`, authRoutes);
app.use(`${Config.apiPrefix}/organizations`, organizationRoutes);
app.use(`${Config.apiPrefix}/branches`, branchRoutes);
app.use(`${Config.apiPrefix}/departments`, departmentRoutes);
app.use(`${Config.apiPrefix}/teams`, teamRoutes);
app.use(`${Config.apiPrefix}/designations`, designationRoutes);
app.use(`${Config.apiPrefix}/employees`, employeeRoutes);
app.use(`${Config.apiPrefix}/recruitment`, recruitmentRoutes);
app.use(`${Config.apiPrefix}/onboarding`, onboardingRoutes);
app.use(`${Config.apiPrefix}/attendance`, attendanceRoutes);
app.use(`${Config.apiPrefix}/leaves`, leaveRoutes);
app.use(`${Config.apiPrefix}/shifts`, shiftRoutes);
app.use(`${Config.apiPrefix}/payroll`, payrollRoutes);
app.use(`${Config.apiPrefix}/performance`, performanceRoutes);
app.use(`${Config.apiPrefix}/training`, trainingRoutes);
app.use(`${Config.apiPrefix}/assets`, assetRoutes);
app.use(`${Config.apiPrefix}/expenses`, expenseRoutes);
app.use(`${Config.apiPrefix}/travel`, travelRoutes);
app.use(`${Config.apiPrefix}/documents`, documentRoutes);
app.use(`${Config.apiPrefix}/helpdesk`, helpdeskRoutes);
app.use(`${Config.apiPrefix}/announcements`, announcementRoutes);
app.use(`${Config.apiPrefix}/policies`, policyRoutes);
app.use(`${Config.apiPrefix}/notifications`, notificationRoutes);
app.use(`${Config.apiPrefix}/audit-logs`, auditRoutes);
app.use(`${Config.apiPrefix}/reports`, reportRoutes);
app.use(`${Config.apiPrefix}/dashboard`, dashboardRoutes);
app.use(`${Config.apiPrefix}/upload`, uploadRoutes);

// Fallback 404 handler
app.use((req: Request, res: Response, next: NextFunction) => {
  next(ApiError.notFound(`Endpoint not found: ${req.method} ${req.originalUrl}`));
});

// Centralized error handling
app.use(errorHandler);

export default app;
