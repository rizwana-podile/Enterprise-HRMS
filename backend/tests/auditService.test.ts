import { describe, it, expect, vi, beforeEach } from "vitest";
import { AuditService } from "../src/services/AuditService.js";
import { AuditLog } from "../src/models/index.js";

describe("AuditService guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("normalizes NaN pagination values to safe defaults", async () => {
    const chain = { sort: () => ({ skip: () => ({ limit: async () => [] }) }) };
    vi.spyOn(AuditLog, "find").mockReturnValue(chain as any);
    vi.spyOn(AuditLog, "countDocuments").mockResolvedValue(0);

    const res = await AuditService.getLogs("org1", { page: NaN, limit: NaN });
    expect(res.page).toBe(1);
    expect(res.limit).toBe(50);
  });

  it("rejects inverted or invalid date ranges", async () => {
    await expect(AuditService.getLogs("org1", { startDate: "2026-12-20", endDate: "2026-12-01" })).rejects.toThrow(/startDate/i);
    await expect(AuditService.getLogs("org1", { startDate: "bad-date" })).rejects.toThrow(/startDate/i);
  });
});
