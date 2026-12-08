import { describe, it, expect, vi, afterEach } from "vitest";
import { ShiftService } from "../src/services/ShiftService.js";
import { ShiftSwapRequest } from "../src/models/index.js";

describe("ShiftService swap validation & state guards", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("rejects self-swap requests and missing employee IDs", async () => {
    await expect(
      ShiftService.requestSwap({ requesterEmployeeId: "emp1" as any, targetEmployeeId: "emp1" as any })
    ).rejects.toThrow(/yourself/i);

    await expect(
      ShiftService.requestSwap({ requesterEmployeeId: "emp1" as any })
    ).rejects.toThrow(/required/i);
  });

  it("rejects invalid review statuses and duplicate reviews of non-pending swaps", async () => {
    await expect(
      ShiftService.reviewSwap("s1", "INVALID" as any, "mgr1")
    ).rejects.toThrow(/APPROVED or REJECTED/i);

    vi.spyOn(ShiftSwapRequest, "findOne").mockResolvedValue({
      _id: "s1",
      status: "APPROVED",
    } as any);

    await expect(
      ShiftService.reviewSwap("s1", "REJECTED", "mgr1", "org1")
    ).rejects.toThrow(/already been APPROVED/i);
  });
});
