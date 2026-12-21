import { describe, it, expect, vi, beforeEach } from "vitest";
import { CompanyPolicyService } from "../src/services/CompanyPolicyService.js";
import { CompanyPolicy } from "../src/models/index.js";

describe("CompanyPolicyService guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("blocks acknowledging unpublished policies", async () => {
    vi.spyOn(CompanyPolicy, "findOne").mockResolvedValue({ _id: "p1", status: "DRAFT", acknowledgments: [] } as any);
    await expect(CompanyPolicyService.acknowledgePolicy("p1", "e1", "org1")).rejects.toThrow(/published/i);
  });

  it("initializes missing acknowledgments array and records acknowledgment once", async () => {
    const doc: any = { _id: "p1", status: "PUBLISHED", acknowledgments: undefined, save: vi.fn().mockResolvedValue(undefined) };
    vi.spyOn(CompanyPolicy, "findOne").mockResolvedValue(doc);

    await CompanyPolicyService.acknowledgePolicy("p1", "e1", "org1");
    expect(doc.acknowledgments.length).toBe(1);
    expect(doc.save).toHaveBeenCalledTimes(1);

    await CompanyPolicyService.acknowledgePolicy("p1", "e1", "org1");
    expect(doc.acknowledgments.length).toBe(1);
    expect(doc.save).toHaveBeenCalledTimes(1);
  });
});
