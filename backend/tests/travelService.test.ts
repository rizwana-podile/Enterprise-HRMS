import { describe, it, expect, vi, beforeEach } from "vitest";
import { TravelService } from "../src/services/TravelService.js";
import { TravelRequest } from "../src/models/index.js";

describe("TravelService workflow state guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("blocks finance approval before manager approval", async () => {
    vi.spyOn(TravelRequest, "findOne").mockResolvedValue({ _id: "t1", status: "SUBMITTED" } as any);
    await expect(TravelService.approveByFinance("t1", "fin1", "ok", "org1")).rejects.toThrow(/manager approval/i);
  });

  it("blocks manager approval on already-approved requests and rejects inverted dates", async () => {
    vi.spyOn(TravelRequest, "findOne").mockResolvedValue({ _id: "t1", status: "FINANCE_APPROVED" } as any);
    await expect(TravelService.approveByManager("t1", "mgr1", "ok", "org1")).rejects.toThrow(/FINANCE_APPROVED/i);

    await expect(TravelService.createRequest({
      organizationId: "org1" as any,
      departureDate: new Date("2026-12-20"),
      returnDate: new Date("2026-12-10")
    })).rejects.toThrow(/returnDate/i);
  });
});
