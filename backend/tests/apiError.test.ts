import { describe, it, expect } from "vitest";
import { ApiError } from "../src/middleware/errorHandler.js";

describe("ApiError factory helpers", () => {
  it("constructs standard HTTP error status codes and messages", () => {
    const bad = ApiError.badRequest("Invalid input");
    expect(bad.statusCode).toBe(400);
    expect(bad.message).toBe("Invalid input");

    const unauth = ApiError.unauthorized("Auth required");
    expect(unauth.statusCode).toBe(401);

    const forbidden = ApiError.forbidden("No access");
    expect(forbidden.statusCode).toBe(403);

    const missing = ApiError.notFound("Missing resource");
    expect(missing.statusCode).toBe(404);

    const conflict = ApiError.conflict("Duplicate entry");
    expect(conflict.statusCode).toBe(409);
  });

  it("preserves Error inheritance and stack trace", () => {
    const err = ApiError.badRequest("Test");
    expect(err instanceof Error).toBe(true);
    expect(err instanceof ApiError).toBe(true);
    expect(typeof err.stack).toBe("string");
  });
});
