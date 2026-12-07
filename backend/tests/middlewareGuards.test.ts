import { describe, it, expect, vi } from "vitest";
import { errorHandler } from "../src/middleware/errorHandler.js";
import { sanitizeUploadFieldname, isAllowedUploadExtension } from "../src/middleware/upload.js";

function mockRes() {
  const res: any = {
    statusCode: 200,
    body: null,
    status: vi.fn((code: number) => {
      res.statusCode = code;
      return res;
    }),
    json: vi.fn((payload: any) => {
      res.body = payload;
      return res;
    }),
  };
  return res;
}

describe("errorHandler and upload sanitization guards", () => {
  it("maps SyntaxError, CastError, and MulterError to proper 4xx responses", () => {
    const req: any = { method: "POST", url: "/api/test" };
    const next = vi.fn();

    const jsonErr: any = new SyntaxError("Unexpected token");
    jsonErr.status = 400;
    jsonErr.body = "{";
    const jsonRes = mockRes();
    errorHandler(jsonErr, req, jsonRes, next);
    expect(jsonRes.statusCode).toBe(400);

    const castRes = mockRes();
    errorHandler({ name: "CastError", path: "id", message: "Cast failed" }, req, castRes, next);
    expect(castRes.statusCode).toBe(400);

    const multerRes = mockRes();
    errorHandler({ name: "MulterError", code: "LIMIT_FILE_SIZE", message: "File too large" }, req, multerRes, next);
    expect(multerRes.statusCode).toBe(413);
  });

  it("sanitizes upload fieldnames and validates allowed extensions", () => {
    expect(sanitizeUploadFieldname("../../etc/passwd")).toBe("etcpasswd");
    expect(sanitizeUploadFieldname("avatar_1")).toBe("avatar_1");
    expect(isAllowedUploadExtension("report.pdf")).toBe(true);
    expect(isAllowedUploadExtension("payload.exe")).toBe(false);
  });
});
