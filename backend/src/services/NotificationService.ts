import { Notification, INotification } from "../models/index.js";

export class NotificationService {
  public static async getForUser(userId: string): Promise<INotification[]> {
    return Notification.find({ recipientUserId: userId }).sort({ createdAt: -1 }).limit(50);
  }

  public static async create(data: Partial<INotification>): Promise<INotification> {
    return Notification.create(data);
  }

  public static async markAsRead(id: string): Promise<void> {
    await Notification.findByIdAndUpdate(id, { $set: { isRead: true, readAt: new Date() } });
  }

  public static async markAllAsRead(userId: string): Promise<void> {
    await Notification.updateMany({ recipientUserId: userId, isRead: false }, { $set: { isRead: true, readAt: new Date() } });
  }
}
