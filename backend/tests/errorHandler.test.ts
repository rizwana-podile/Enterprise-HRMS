import { describe, it, expect } from "vitest";
import { errorHandler, ApiError } from "../src/middleware/errorHandler.js";

function mockRes() {
  const res: any = { statusCode: 200, body: null };
  res.status = (c: number) => { res.statusCode = c; return res; };
  res.json = (b: any) => { res.body = b; return res; };
  return res;
}

describe("Enterprise HRMS errorHandler", () => {
  it("handles malformed JSON SyntaxError with 400 and CastError with 404", () => {
    const jsonErr: any = new SyntaxError("Bad JSON");
    jsonErr.status = 400;
    jsonErr.body = "{";
    const r1 = mockRes();
    errorHandler(jsonErr, { method: "POST", url: "/api" } as any, r1, () => {});
    expect(r1.statusCode).toBe(400);

    const r2 = mockRes();
    errorHandler({ name: "CastError", value: "abc", message: "cast" }, { method: "GET", url: "/api/x" } as any, r2, () => {});
    expect(r2.statusCode).toBe(404);

    const r3 = mockRes();
    errorHandler(ApiError.conflict("Already exists"), { method: "POST", url: "/api" } as any, r3, () => {});
    expect(r3.statusCode).toBe(409);
  });
});
