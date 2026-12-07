import { describe, it, expect, afterEach } from "vitest";
import { Config } from "../src/config/index.js";

describe("Enterprise HRMS JWT secret enforcement", () => {
  const prevSecret = process.env.JWT_SECRET;
  const prevRefresh = process.env.JWT_REFRESH_SECRET;
  const prevEnv = process.env.NODE_ENV;

  afterEach(() => {
    if (prevSecret === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = prevSecret;
    if (prevRefresh === undefined) delete process.env.JWT_REFRESH_SECRET;
    else process.env.JWT_REFRESH_SECRET = prevRefresh;
    if (prevEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevEnv;
  });

  it("throws in production when JWT secrets are unset", () => {
    delete process.env.JWT_SECRET;
    delete process.env.JWT_REFRESH_SECRET;
    process.env.NODE_ENV = "production";
    expect(() => Config.jwt.secret).toThrow(/JWT_SECRET/);
    expect(() => Config.jwt.refreshSecret).toThrow(/JWT_REFRESH_SECRET/);
  });

  it("returns configured secret or ephemeral dev secret outside production", () => {
    delete process.env.JWT_SECRET;
    process.env.NODE_ENV = "test";
    expect(Config.jwt.secret.length).toBeGreaterThanOrEqual(32);

    process.env.JWT_SECRET = "hrms-explicit-secret";
    expect(Config.jwt.secret).toBe("hrms-explicit-secret");
  });
});
