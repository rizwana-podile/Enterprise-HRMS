import { Announcement, IAnnouncement } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AnnouncementService {
  public static async getAnnouncements(orgId: string, departmentId?: string): Promise<IAnnouncement[]> {
    const audienceConditions: any[] = [{ targetAudience: "ALL" }];
    if (departmentId && String(departmentId).trim()) {
      audienceConditions.push({ targetDepartmentIds: String(departmentId).trim() });
    }
    const query: any = {
      organizationId: orgId,
      $or: audienceConditions,
    };
    return Announcement.find(query).populate("authorId").sort({ publishDate: -1 });
  }

  public static async createAnnouncement(data: Partial<IAnnouncement>): Promise<IAnnouncement> {
    if (!data || typeof data.title !== "string" || !data.title.trim()) {
      throw ApiError.badRequest("Announcement title is required");
    }
    if (typeof data.content !== "string" || !data.content.trim()) {
      throw ApiError.badRequest("Announcement content is required");
    }
    return Announcement.create({
      ...data,
      title: data.title.trim(),
      content: data.content.trim(),
    });
  }

  public static async markAsRead(announcementId: string, employeeId: string): Promise<void> {
    if (!announcementId || !employeeId) {
      throw ApiError.badRequest("announcementId and employeeId are required");
    }
    const updated = await Announcement.findByIdAndUpdate(
      announcementId,
      { $addToSet: { readReceipts: { employeeId, readAt: new Date() } } },
      { new: true }
    );
    if (!updated) {
      throw ApiError.notFound("Announcement not found");
    }
  }
}
