import fs from "fs";
import path from "path";

const testDir = "C:/Users/user/.gemini/antigravity/scratch/enterprise-hrms/backend/tests";
fs.mkdirSync(testDir, { recursive: true });

function writeTest(fileName, content) {
  const full = path.join(testDir, fileName);
  fs.writeFileSync(full, content.trim() + "\n", "utf8");
  console.log("[Test Generated] " + fileName);
}

// 1. setup.ts
writeTest("setup.ts", `
import { beforeAll, afterAll } from "vitest";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

beforeAll(async () => {
  await connectDatabase();
});

afterAll(async () => {
  await disconnectDatabase();
});
`);

// 2. auth.test.ts
writeTest("auth.test.ts", `
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

describe("Authentication API (/api/auth)", () => {
  beforeAll(async () => {
    await connectDatabase();
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it("should fail login with incorrect password", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "employee@acmeglobal.com", password: "WrongPassword!" });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("should successfully log in with valid demo employee credentials", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ email: "employee@acmeglobal.com", password: "Password123!" });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty("accessToken");
    expect(res.body.data).toHaveProperty("refreshToken");
    expect(res.body.data.user.role).toBe("EMPLOYEE");
  });

  it("should access /api/auth/me with valid Bearer token", async () => {
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: "employee@acmeglobal.com", password: "Password123!" });

    const token = loginRes.body.data.accessToken;

    const meRes = await request(app)
      .get("/api/auth/me")
      .set("Authorization", \`Bearer \${token}\`);

    expect(meRes.status).toBe(200);
    expect(meRes.body.success).toBe(true);
    expect(meRes.body.data.email).toBe("employee@acmeglobal.com");
  });

  it("should reject access without token", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });
});
`);

// 3. rbac.test.ts
writeTest("rbac.test.ts", `
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

describe("Role-Based Access Control (RBAC)", () => {
  let employeeToken: string;
  let hrAdminToken: string;

  beforeAll(async () => {
    await connectDatabase();

    const empLogin = await request(app)
      .post("/api/auth/login")
      .send({ email: "employee@acmeglobal.com", password: "Password123!" });
    employeeToken = empLogin.body.data.accessToken;

    const hrLogin = await request(app)
      .post("/api/auth/login")
      .send({ email: "hradmin@acmeglobal.com", password: "Password123!" });
    hrAdminToken = hrLogin.body.data.accessToken;
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it("should deny standard Employee from creating a Department (403 Forbidden)", async () => {
    const res = await request(app)
      .post("/api/departments")
      .set("Authorization", \`Bearer \${employeeToken}\`)
      .send({ name: "Rogue Department", code: "ROGUE" });

    expect(res.status).toBe(403);
  });

  it("should allow HR Admin to view departments (200 OK)", async () => {
    const res = await request(app)
      .get("/api/departments")
      .set("Authorization", \`Bearer \${hrAdminToken}\`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
`);

// 4. employee.test.ts
writeTest("employee.test.ts", `
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

describe("Employee Management (/api/employees)", () => {
  let hrToken: string;

  beforeAll(async () => {
    await connectDatabase();
    const login = await request(app)
      .post("/api/auth/login")
      .send({ email: "hradmin@acmeglobal.com", password: "Password123!" });
    hrToken = login.body.data.accessToken;
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it("should list employees with pagination and filters", async () => {
    const res = await request(app)
      .get("/api/employees?page=1&limit=10")
      .set("Authorization", \`Bearer \${hrToken}\`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.employees.length).toBeGreaterThan(0);
    expect(res.body).toHaveProperty("total");
    expect(res.body).toHaveProperty("totalPages");
  });

  it("should get employee details by ID", async () => {
    const listRes = await request(app)
      .get("/api/employees")
      .set("Authorization", \`Bearer \${hrToken}\`);

    const empId = listRes.body.employees[0]._id;

    const detailRes = await request(app)
      .get(\`/api/employees/\${empId}\`)
      .set("Authorization", \`Bearer \${hrToken}\`);

    expect(detailRes.status).toBe(200);
    expect(detailRes.body.data._id).toBe(empId);
    expect(detailRes.body.data).toHaveProperty("employeeCode");
    expect(detailRes.body.data).toHaveProperty("firstName");
  });
});
`);

// 5. attendance.test.ts
writeTest("attendance.test.ts", `
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { AttendanceEngine } from "../src/utils/attendanceEngine.js";

describe("Attendance Engine Calculation Tests", () => {
  it("should mark punch as late if past grace period", () => {
    const checkIn = new Date("2026-03-10T09:30:00Z");
    const result = AttendanceEngine.calculate({
      checkIn,
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      graceMinutes: 15,
    });

    expect(result.isLate).toBe(true);
    expect(result.lateMinutes).toBeGreaterThan(0);
  });

  it("should mark on-time punch correctly", () => {
    const checkIn = new Date("2026-03-10T08:55:00Z");
    const result = AttendanceEngine.calculate({
      checkIn,
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      graceMinutes: 15,
    });

    expect(result.isLate).toBe(false);
    expect(result.lateMinutes).toBe(0);
  });

  it("should compute overtime when working hours exceed expected duration", () => {
    const checkIn = new Date("2026-03-10T09:00:00Z");
    const checkOut = new Date("2026-03-10T19:30:00Z"); // 10.5 hrs

    const result = AttendanceEngine.calculate({
      checkIn,
      checkOut,
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      expectedWorkHours: 8,
    });

    expect(result.totalHours).toBe(10.5);
    expect(result.isOvertime).toBe(true);
    expect(result.overtimeMinutes).toBe(150); // 2.5 hrs = 150 mins
    expect(result.status).toBe("PRESENT");
  });
});
`);

// 6. payroll.test.ts
writeTest("payroll.test.ts", `
import { describe, it, expect } from "vitest";
import { PayrollEngine } from "../src/utils/payrollEngine.js";

describe("Payroll Engine Calculations", () => {
  it("should accurately compute gross, tax, PF, and net salary", () => {
    const result = PayrollEngine.calculate({
      basicSalary: 5000,
      hraPercentage: 40,
      specialAllowancePercentage: 15,
      conveyance: 1600,
      medicalAllowance: 1250,
      bonus: 1000,
    });

    expect(result.basicSalary).toBe(5000);
    expect(result.hra).toBe(2000); // 40% of 5000
    expect(result.specialAllowance).toBe(750); // 15% of 5000
    expect(result.grossSalary).toBe(5000 + 2000 + 750 + 1600 + 1250 + 1000);
    expect(result.providentFund).toBe(600); // 12% of 5000
    expect(result.netSalary).toBe(result.grossSalary - result.totalDeductions);
    expect(result.breakdown.earnings.length).toBeGreaterThan(4);
    expect(result.breakdown.deductions.length).toBeGreaterThan(2);
  });
});
`);

// 7. seed.test.ts
writeTest("seed.test.ts", `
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
    it(\`should successfully authenticate \${role} (\${email})\`, async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email, password: "Password123!" });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.role).toBe(role);
    });
  });
});
`);

console.log("All test suites generated.");
