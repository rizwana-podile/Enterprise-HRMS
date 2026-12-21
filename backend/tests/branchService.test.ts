import { describe, it, expect, vi, beforeEach } from "vitest";
import { BranchService } from "../src/services/BranchService.js";
import { Branch } from "../src/models/index.js";

describe("BranchService validation and tenant guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("rejects empty branch name on create", async () => {
    await expect(BranchService.create({ name: "   " })).rejects.toThrow(/Branch name/i);
  });

  it("strips organizationId from update payloads", async () => {
    let capturedUpdate: any;
    vi.spyOn(Branch, "findOneAndUpdate").mockImplementation(async (_q, u: any) => {
      capturedUpdate = u.$set;
      return { _id: "b1", ...u.$set } as any;
    });
    await BranchService.update("b1", { name: " HQ ", organizationId: "evil-org" as any }, "org1");
    expect(capturedUpdate.name).toBe("HQ");
    expect(capturedUpdate.organizationId).toBeUndefined();
  });
});
