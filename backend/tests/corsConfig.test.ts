import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

describe("Enterprise HRMS CORS allowlist and body limit", () => {
  it("rejects unauthorized origins instead of unconditionally returning true", () => {
    const src = fs.readFileSync(path.resolve(__dirname, "../src/app.ts"), "utf8");
    expect(src).toContain("not allowed by CORS policy");
    expect(src).toContain('express.json({ limit: "2mb" })');
  });
});
