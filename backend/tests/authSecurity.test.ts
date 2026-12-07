import { describe, it, expect, beforeAll, afterAll, afterEach } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { User } from "../src/models/index.js";
import { connectDatabase, disconnectDatabase } from "../src/database/connection.js";

describe("Auth Security & Registration Privilege Checks", () => {
  const testEmails: string[] = [];

  beforeAll(async () => {
    await connectDatabase();
  });

  afterEach(async () => {
    if (testEmails.length > 0) {
      await User.deleteMany({ email: { $in: testEmails } });
      testEmails.length = 0;
    }
  });

  afterAll(async () => {
    await disconnectDatabase();
  });

  it("ignores privileged role on public registration and omits passwordHash", async () => {
    const email = `sec-test-${Date.now()}@example.com`;
    testEmails.push(email);

    const res = await request(app)
      .post("/api/auth/register")
      .send({ email, password: "StrongPassword123!", role: "SUPER_ADMIN" });

    expect(res.status).toBe(201);
    expect(res.body.data.user.role).toBe("EMPLOYEE");
    expect(res.body.data.user.passwordHash).toBeUndefined();
  });

  it("rejects short passwords and non-string login payloads with 400", async () => {
    const shortRes = await request(app)
      .post("/api/auth/register")
      .send({ email: "short@example.com", password: "123" });
    expect(shortRes.status).toBe(400);

    const badLoginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: { $ne: "" }, password: "Password123!" });
    expect(badLoginRes.status).toBe(400);
  });
});
