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
      .set("Authorization", `Bearer ${hrToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.employees.length).toBeGreaterThan(0);
    expect(res.body).toHaveProperty("total");
    expect(res.body).toHaveProperty("totalPages");
  });

  it("should get employee details by ID", async () => {
    const listRes = await request(app)
      .get("/api/employees")
      .set("Authorization", `Bearer ${hrToken}`);

    const empId = listRes.body.employees[0]._id;

    const detailRes = await request(app)
      .get(`/api/employees/${empId}`)
      .set("Authorization", `Bearer ${hrToken}`);

    expect(detailRes.status).toBe(200);
    expect(detailRes.body.data._id).toBe(empId);
    expect(detailRes.body.data).toHaveProperty("employeeCode");
    expect(detailRes.body.data).toHaveProperty("firstName");
  });
});
