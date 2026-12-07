import { describe, it, expect } from "vitest";
import { AuthController } from "../src/controllers/AuthController.js";
import { UserRole } from "../src/config/index.js";

describe("AuthController.register privilege escalation guard", () => {
  it("forwards a 403 ApiError when attempting self-registration as SUPER_ADMIN", async () => {
    let forwardedErr: any = null;
    await AuthController.register(
      { body: { email: "hacker@acme.com", password: "Password123!", role: UserRole.SUPER_ADMIN } } as any,
      {} as any,
      (err) => { forwardedErr = err; }
    );
    expect(forwardedErr).toBeTruthy();
    expect(forwardedErr.statusCode).toBe(403);
  });
});
