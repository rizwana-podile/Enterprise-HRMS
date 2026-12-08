import { describe, it, expect, vi, afterEach } from "vitest";
import { AnnouncementService } from "../src/services/AnnouncementService.js";
import { Announcement } from "../src/models/index.js";

describe("AnnouncementService validation and query guards", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("omits undefined targetDepartmentIds filter when departmentId is not provided", async () => {
    const sortMock = vi.fn().mockResolvedValue([]);
    const populateMock = vi.fn().mockReturnValue({ sort: sortMock });
    const findSpy = vi.spyOn(Announcement, "find").mockReturnValue({ populate: populateMock } as any);

    await AnnouncementService.getAnnouncements("org1");
    expect(findSpy).toHaveBeenCalledWith({
      organizationId: "org1",
      $or: [{ targetAudience: "ALL" }],
    });
  });

  it("rejects blank title or content in createAnnouncement", async () => {
    await expect(
      AnnouncementService.createAnnouncement({ title: "  ", content: "Body" })
    ).rejects.toThrow(/title is required/i);

    await expect(
      AnnouncementService.createAnnouncement({ title: "Notice", content: "" })
    ).rejects.toThrow(/content is required/i);
  });

  it("throws 404 when markAsRead targets a missing announcement", async () => {
    vi.spyOn(Announcement, "findByIdAndUpdate").mockResolvedValue(null);

    await expect(
      AnnouncementService.markAsRead("missing-id", "emp1")
    ).rejects.toThrow(/not found/i);
  });
});
