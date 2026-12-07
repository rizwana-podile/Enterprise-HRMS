import { describe, it, expect } from "vitest";
import { AuthController } from "../src/controllers/AuthController.js";

describe("AuthController input validation", () => {
  it("rejects invalid emails and weak passwords on register", async () => {
    let err1: any = null;
    await AuthController.register({ body: { email: "invalid", password: "Password123", role: "EMPLOYEE" } } as any, {} as any, (e) => { err1 = e; });
    expect(err1.statusCode).toBe(400);

    let err2: any = null;
    await AuthController.register({ body: { email: "a@b.com", password: "123", role: "EMPLOYEE" } } as any, {} as any, (e) => { err2 = e; });
    expect(err2.statusCode).toBe(400);
  });
});
