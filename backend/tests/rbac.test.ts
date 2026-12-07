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
      .set("Authorization", `Bearer ${employeeToken}`)
      .send({ name: "Rogue Department", code: "ROGUE" });

    expect(res.status).toBe(403);
  });

  it("should allow HR Admin to view departments (200 OK)", async () => {
    const res = await request(app)
      .get("/api/departments")
      .set("Authorization", `Bearer ${hrAdminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
