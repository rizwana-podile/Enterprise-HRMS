import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

describe("Seed Data & Demo Accounts Verification", () => {
  beforeAll(async () => {
    await connectDatabase();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  const rolesToVerify = [
    { email: "superadmin@enterprisehrms.internal", role: "SUPER_ADMIN" },
    { email: "orgadmin@acmeglobal.com", role: "ORG_ADMIN" },
    { email: "hradmin@acmeglobal.com", role: "HR_ADMIN" },
    { email: "hrmanager@acmeglobal.com", role: "HR_MANAGER" },
    { email: "manager@acmeglobal.com", role: "DEPARTMENT_MANAGER" },
    { email: "teamlead@acmeglobal.com", role: "TEAM_LEAD" },
    { email: "recruiter@acmeglobal.com", role: "RECRUITER" },
    { email: "payroll@acmeglobal.com", role: "PAYROLL_ADMIN" },
    { email: "finance@acmeglobal.com", role: "FINANCE_MANAGER" },
    { email: "employee@acmeglobal.com", role: "EMPLOYEE" },
    { email: "candidate@example.com", role: "CANDIDATE" },
    { email: "auditor@acmeglobal.com", role: "AUDITOR" },
  ];

  rolesToVerify.forEach(({ email, role }) => {
    it(`should successfully authenticate ${role} (${email})`, async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email, password: "Password123!" });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.role).toBe(role);
    });
  });
});
