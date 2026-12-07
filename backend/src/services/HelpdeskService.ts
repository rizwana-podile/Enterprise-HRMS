import { HelpdeskTicket, IHelpdeskTicket } from "../models/index.js";
import { ApiError } from "../middleware/errorHandler.js";

export class HelpdeskService {
  public static async getTickets(orgId: string, filters: any): Promise<IHelpdeskTicket[]> {
    const query: any = { organizationId: orgId };
    if (filters.creatorEmployeeId) query.creatorEmployeeId = filters.creatorEmployeeId;
    if (filters.status) query.status = filters.status;
    if (filters.category) query.category = filters.category;
    if (filters.priority) query.priority = filters.priority;
    return HelpdeskTicket.find(query).populate("creatorEmployeeId assignedEmployeeId").sort({ createdAt: -1 });
  }

  public static async getTicketById(id: string, orgId?: string): Promise<IHelpdeskTicket> {
    const query: any = { _id: id };
    if (orgId) query.organizationId = orgId;
    const ticket = await HelpdeskTicket.findOne(query).populate("creatorEmployeeId assignedEmployeeId");
    if (!ticket) throw ApiError.notFound("Helpdesk ticket not found");
    return ticket;
  }

  public static async createTicket(data: Partial<IHelpdeskTicket>): Promise<IHelpdeskTicket> {
    if (typeof data.subject !== "string" || !data.subject.trim() || typeof data.description !== "string" || !data.description.trim()) {
      throw ApiError.badRequest("Ticket subject and description are required");
    }
    const count = await HelpdeskTicket.countDocuments({ organizationId: data.organizationId });
    const ticketCode = `TKT-${new Date().getFullYear()}-${String(count + 1).padStart(4, "0")}`;
    return HelpdeskTicket.create({
      ...data,
      subject: data.subject.trim(),
      description: data.description.trim(),
      ticketCode,
      status: "OPEN",
    });
  }

  public static async addMessage(
    ticketId: string,
    message: { senderId: string; senderName: string; senderRole: string; message: string; attachmentUrl?: string }
  ): Promise<IHelpdeskTicket> {
    if (typeof message.message !== "string" || !message.message.trim()) {
      throw ApiError.badRequest("Message text is required");
    }
    const ticket = await HelpdeskTicket.findById(ticketId);
    if (!ticket) throw ApiError.notFound("Helpdesk ticket not found");
    if (ticket.status === "CLOSED") {
      throw ApiError.badRequest("Cannot post messages to a closed ticket");
    }
    ticket.messages.push({ ...message, message: message.message.trim(), senderId: message.senderId as any, timestamp: new Date() });
    if (ticket.status === "OPEN" && message.senderRole !== "EMPLOYEE") {
      ticket.status = "IN_PROGRESS";
    }
    await ticket.save();
    return ticket;
  }

  public static async resolveTicket(ticketId: string, resolutionNotes: string): Promise<IHelpdeskTicket> {
    const ticket = await HelpdeskTicket.findById(ticketId);
    if (!ticket) throw ApiError.notFound("Helpdesk ticket not found");
    if (ticket.status === "RESOLVED" || ticket.status === "CLOSED") {
      throw ApiError.badRequest(`Ticket is already '${ticket.status}'`);
    }
    ticket.status = "RESOLVED";
    ticket.resolutionNotes = resolutionNotes;
    ticket.resolvedAt = new Date();
    await ticket.save();
    return ticket;
  }
}
