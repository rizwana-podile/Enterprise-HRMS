import { Announcement, IAnnouncement } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AnnouncementService {
  public static async getAnnouncements(orgId: string, departmentId?: string): Promise<IAnnouncement[]> {
    const query: any = {
      organizationId: orgId,
      $or: [
        { targetAudience: "ALL" },
        { targetDepartmentIds: departmentId },
      ],
    };
    return Announcement.find(query).populate("authorId").sort({ publishDate: -1 });
  }

  public static async createAnnouncement(data: Partial<IAnnouncement>): Promise<IAnnouncement> {
    return Announcement.create(data);
  }

  public static async markAsRead(announcementId: string, employeeId: string): Promise<void> {
    await Announcement.findByIdAndUpdate(announcementId, {
      $addToSet: { readReceipts: { employeeId, readAt: new Date() } },
    });
  }
}
