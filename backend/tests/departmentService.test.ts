import { describe, it, expect, vi, beforeEach } from "vitest";
import { DepartmentService } from "../src/services/DepartmentService.js";
import { Department } from "../src/models/index.js";

describe("DepartmentService guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("rejects setting a department as its own parent", async () => {
    await expect(DepartmentService.update("d1", { parentDepartmentId: "d1" as any }, "org1")).rejects.toThrow(/own parent/i);
  });

  it("strips organizationId during update", async () => {
    let captured: any;
    vi.spyOn(Department, "findOneAndUpdate").mockImplementation(async (_q, u: any) => {
      captured = u.$set;
      return { _id: "d1", ...u.$set } as any;
    });
    await DepartmentService.update("d1", { name: "Engineering", organizationId: "other" as any }, "org1");
    expect(captured.organizationId).toBeUndefined();
  });
});
