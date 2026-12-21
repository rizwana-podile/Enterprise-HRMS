import { Notification, INotification } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class NotificationService {
  public static async getForUser(
    userId: string,
    options: { unreadOnly?: boolean; limit?: number } = {}
  ): Promise<INotification[]> {
    const query: any = { recipientUserId: userId };
    if (options.unreadOnly) query.isRead = false;
    const rawLimit = Number(options.limit);
    const limit = Number.isFinite(rawLimit) && rawLimit >= 1 ? Math.min(100, Math.floor(rawLimit)) : 50;
    return Notification.find(query).sort({ createdAt: -1 }).limit(limit);
  }

  public static async create(data: Partial<INotification>): Promise<INotification> {
    if (!data?.recipientUserId) throw ApiError.badRequest("recipientUserId is required");
    if (!data?.message || typeof data.message !== "string" || !data.message.trim()) {
      throw ApiError.badRequest("Notification message is required");
    }
    return Notification.create({ ...data, message: data.message.trim() });
  }

  public static async markAsRead(id: string, userId?: string): Promise<INotification> {
    const query: any = { _id: id };
    if (userId) query.recipientUserId = userId;
    const updated = await Notification.findOneAndUpdate(
      query,
      { $set: { isRead: true, readAt: new Date() } },
      { new: true }
    );
    if (!updated) throw ApiError.notFound("Notification not found");
    return updated;
  }

  public static async markAllAsRead(userId: string): Promise<void> {
    await Notification.updateMany({ recipientUserId: userId, isRead: false }, { $set: { isRead: true, readAt: new Date() } });
  }
}
