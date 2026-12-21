import { describe, it, expect, vi, beforeEach } from "vitest";
import { OnboardingService } from "../src/services/OnboardingService.js";
import { Onboarding } from "../src/models/index.js";

describe("OnboardingService guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("recalculates completionPercentage and marks COMPLETED at 100%", async () => {
    const doc: any = {
      _id: "o1",
      checklist: [{ id: "doc_1", isCompleted: false }],
      completionPercentage: 0,
      status: "IN_PROGRESS",
      save: vi.fn().mockResolvedValue(undefined),
    };
    vi.spyOn(Onboarding, "findOne").mockResolvedValue(doc);

    const updated = await OnboardingService.toggleChecklistItem("o1", "doc_1", true, "u1", "org1");
    expect(updated.completionPercentage).toBe(100);
    expect(updated.status).toBe("COMPLETED");
  });

  it("scopes toggleChecklistItem lookup by orgId", async () => {
    const spy = vi.spyOn(Onboarding, "findOne").mockResolvedValue(null);
    await expect(OnboardingService.toggleChecklistItem("o1", "doc_1", true, "u1", "org2")).rejects.toThrow(/not found/i);
    expect(spy).toHaveBeenCalledWith({ _id: "o1", organizationId: "org2" });
  });
});
