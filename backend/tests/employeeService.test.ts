import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { EmployeeService } from "../src/services/EmployeeService.js";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

describe("EmployeeService search regex escaping and validation", () => {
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

  it("handles regex special characters in employee search without throwing 500", async () => {
    const res = await request(app)
      .get("/api/employees?search=" + encodeURIComponent("[c++(test"))
      .set("Authorization", `Bearer ${hrToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.employees)).toBe(true);
  });

  it("rejects employee creation missing required firstName/lastName/email", async () => {
    await expect(
      EmployeeService.create({ firstName: "Jane" })
    ).rejects.toMatchObject({ statusCode: 400 });
  });
});
