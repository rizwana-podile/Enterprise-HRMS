import { describe, it, expect, vi, afterEach } from "vitest";
import { LeaveService } from "../src/services/LeaveService.js";
import { LeaveRequest } from "../src/models/index.js";

describe("LeaveService validation and state transition guards", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("rejects reversed or invalid date ranges and missing reason in applyLeave", async () => {
    await expect(
      LeaveService.applyLeave({
        organizationId: "org1",
        employeeId: "emp1",
        leaveTypeId: "lt1",
        startDate: new Date("2026-06-10"),
        endDate: new Date("2026-06-05"),
        reason: "Vacation",
      })
    ).rejects.toMatchObject({ statusCode: 400 });

    await expect(
      LeaveService.applyLeave({
        organizationId: "org1",
        employeeId: "emp1",
        leaveTypeId: "lt1",
        startDate: new Date("2026-06-05"),
        endDate: new Date("2026-06-06"),
        reason: "   ",
      })
    ).rejects.toMatchObject({ statusCode: 400 });
  });

  it("prevents double-approval or double-rejection of already processed leave requests", async () => {
    vi.spyOn(LeaveRequest, "findById").mockResolvedValue({
      _id: "lr1",
      status: "REJECTED",
    } as any);

    await expect(LeaveService.approveByHr("lr1", "hr1", "Late approve")).rejects.toMatchObject({ statusCode: 400 });
    await expect(LeaveService.reject("lr1", "hr1", true, "Second reject")).rejects.toMatchObject({ statusCode: 400 });
  });
});
