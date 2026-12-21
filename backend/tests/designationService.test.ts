import { describe, it, expect, vi, beforeEach } from "vitest";
import { DesignationService } from "../src/services/DesignationService.js";
import { Designation } from "../src/models/index.js";

describe("DesignationService validation and tenant guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("rejects empty title on create", async () => {
    await expect(DesignationService.create({ title: "" })).rejects.toThrow(/title/i);
  });

  it("strips organizationId during update", async () => {
    let captured: any;
    vi.spyOn(Designation, "findOneAndUpdate").mockImplementation(async (_q, u: any) => {
      captured = u.$set;
      return { _id: "ds1", ...u.$set } as any;
    });
    await DesignationService.update("ds1", { title: "Staff Engineer", organizationId: "hijack" as any }, "org1");
    expect(captured.organizationId).toBeUndefined();
  });
});
