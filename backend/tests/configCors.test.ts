import { describe, it, expect } from "vitest";
import { resolveJwtSecret, Config } from "../src/config/index.js";
import { isAllowedCorsOrigin } from "../src/app.js";

describe("CORS allowlist and JWT production secret checks", () => {
  it("throws in production if JWT_SECRET or JWT_REFRESH_SECRET is missing or default", () => {
    expect(() => resolveJwtSecret({ NODE_ENV: "production" }, "access")).toThrow();
    expect(() => resolveJwtSecret({ NODE_ENV: "production" }, "refresh")).toThrow();
    expect(resolveJwtSecret({ NODE_ENV: "production", JWT_SECRET: "prod-secret-xyz" }, "access")).toBe("prod-secret-xyz");
  });

  it("allows configured/local origins and blocks untrusted origins in CORS policy", () => {
    expect(isAllowedCorsOrigin(undefined)).toBe(true);
    expect(isAllowedCorsOrigin(Config.clientUrl)).toBe(true);
    expect(isAllowedCorsOrigin("http://localhost:3000")).toBe(true);
    expect(isAllowedCorsOrigin("https://evil-attacker.example.com")).toBe(false);
    expect(isAllowedCorsOrigin("https://localhost.evil.example.com")).toBe(false);
  });
});
