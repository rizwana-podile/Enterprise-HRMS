import { describe, it, expect, vi, afterEach } from "vitest";
import { ExpenseService } from "../src/services/ExpenseService.js";
import { HelpdeskService } from "../src/services/HelpdeskService.js";
import { ExpenseClaim, HelpdeskTicket } from "../src/models/index.js";

describe("ExpenseService and HelpdeskService state transition guards", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("rejects non-positive expense amounts and invalid workflow transitions", async () => {
    await expect(
      ExpenseService.createClaim({ organizationId: "org1", amount: 0 })
    ).rejects.toMatchObject({ statusCode: 400 });

    vi.spyOn(ExpenseClaim, "findById").mockResolvedValue({
      _id: "exp1",
      status: "SUBMITTED",
    } as any);

    await expect(ExpenseService.approveByFinance("exp1", "fin1")).rejects.toMatchObject({ statusCode: 400 });
    await expect(ExpenseService.markReimbursed("exp1")).rejects.toMatchObject({ statusCode: 400 });
    await expect(ExpenseService.reject("exp1", "   ")).rejects.toMatchObject({ statusCode: 400 });
  });

  it("validates helpdesk ticket fields and guards closed/resolved transitions", async () => {
    await expect(
      HelpdeskService.createTicket({ organizationId: "org1", subject: " ", description: "Missing" })
    ).rejects.toMatchObject({ statusCode: 400 });

    await expect(
      HelpdeskService.addMessage("t1", { senderId: "u1", senderName: "A", senderRole: "EMPLOYEE", message: "" })
    ).rejects.toMatchObject({ statusCode: 400 });

    vi.spyOn(HelpdeskTicket, "findById").mockResolvedValue({
      _id: "t1",
      status: "CLOSED",
      messages: [],
    } as any);

    await expect(
      HelpdeskService.addMessage("t1", { senderId: "u1", senderName: "A", senderRole: "EMPLOYEE", message: "ping" })
    ).rejects.toMatchObject({ statusCode: 400 });

    await expect(HelpdeskService.resolveTicket("t1", "Done")).rejects.toMatchObject({ statusCode: 400 });
  });
});
