import { describe, it, expect, vi, afterEach } from "vitest";
import { AssetService } from "../src/services/AssetService.js";
import { Asset } from "../src/models/index.js";

describe("AssetService lifecycle and tenant guards", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("blocks assigning assets that are in MAINTENANCE or RETIRED status", async () => {
    vi.spyOn(Asset, "findOne").mockResolvedValue({
      _id: "a1",
      status: "MAINTENANCE",
    } as any);

    await expect(
      AssetService.assignAsset("a1", "emp1", "org1")
    ).rejects.toThrow(/MAINTENANCE/i);
  });

  it("blocks returning an asset that is not currently ASSIGNED", async () => {
    vi.spyOn(Asset, "findOne").mockResolvedValue({
      _id: "a2",
      status: "AVAILABLE",
    } as any);

    await expect(
      AssetService.returnAsset("a2", "GOOD", undefined, "org1")
    ).rejects.toThrow(/not currently assigned/i);
  });

  it("enforces orgId tenant scoping in returnAsset when provided", async () => {
    const spy = vi.spyOn(Asset, "findOne").mockResolvedValue(null);

    await expect(
      AssetService.returnAsset("a3", "GOOD", undefined, "org-tenant-2")
    ).rejects.toThrow(/not found/i);

    expect(spy).toHaveBeenCalledWith({ _id: "a3", organizationId: "org-tenant-2" });
  });
});
