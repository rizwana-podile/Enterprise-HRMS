import { describe, it, expect } from "vitest";
import { hashPassword, comparePassword } from "../src/utils/password.js";
import { generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken } from "../src/utils/jwt.js";
import { UserRole } from "../src/config/index.js";

describe("Password hashing and JWT token helpers", () => {
  it("hashes and verifies passwords accurately", async () => {
    const hash = await hashPassword("Enterprise@2026");
    expect(await comparePassword("Enterprise@2026", hash)).toBe(true);
    expect(await comparePassword("WrongPassword", hash)).toBe(false);
  });

  it("signs and verifies access and refresh JWT tokens", () => {
    const payload = { userId: "emp-101", email: "hr@acme.com", role: UserRole.HR_MANAGER };
    const access = generateAccessToken(payload);
    const refresh = generateRefreshToken(payload);
    expect(verifyAccessToken(access).userId).toBe("emp-101");
    expect(verifyRefreshToken(refresh).role).toBe(UserRole.HR_MANAGER);
  });
});
