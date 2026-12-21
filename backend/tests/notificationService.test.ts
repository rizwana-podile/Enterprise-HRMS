import { describe, it, expect, vi, beforeEach } from "vitest";
import { NotificationService } from "../src/services/NotificationService.js";
import { Notification } from "../src/models/index.js";

describe("NotificationService ownership and guards", () => {
  beforeEach(() => vi.restoreAllMocks());

  it("scopes markAsRead by recipientUserId and throws 404 when missing", async () => {
    const spy = vi.spyOn(Notification, "findOneAndUpdate").mockResolvedValue(null);
    await expect(NotificationService.markAsRead("n1", "user-2")).rejects.toThrow(/not found/i);
    expect(spy).toHaveBeenCalledWith({ _id: "n1", recipientUserId: "user-2" }, expect.any(Object), { new: true });
  });

  it("rejects empty notification message on create", async () => {
    await expect(NotificationService.create({ recipientUserId: "u1" as any, message: "   " })).rejects.toThrow(/message/i);
  });
});
