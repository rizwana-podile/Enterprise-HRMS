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
      .set("Authorization", `Bearer ${token}`);

    expect(meRes.status).toBe(200);
    expect(meRes.body.success).toBe(true);
    expect(meRes.body.data.email).toBe("employee@acmeglobal.com");
  });

  it("should reject access without token", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.status).toBe(401);
  });
});
