import { Logger } from "./logger.js";

export interface EmailPayload {
  to: string;
  subject: string;
  bodyHtml: string;
  templateType: "WELCOME" | "RESET_PASSWORD" | "INTERVIEW_INVITE" | "OFFER_LETTER" | "LEAVE_APPROVAL" | "LEAVE_REJECTION" | "PAYSLIP_READY" | "TICKET_UPDATE" | "ANNOUNCEMENT";
  context?: Record<string, any>;
}

export class EmailService {
  public static async send(payload: EmailPayload): Promise<{ success: boolean; messageId: string }> {
    const messageId = "msg_" + Math.random().toString(36).substring(2, 12);
    // In dev / production logger mode, log cleanly
    Logger.info(`[EmailService] Dispatched email (${payload.templateType}) to ${payload.to} | Subject: ${payload.subject} | ID: ${messageId}`);
    return { success: true, messageId };
  }

  public static renderWelcomeTemplate(employeeName: string, email: string, tempPass: string, orgName: string): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Welcome to ${orgName}!</h2>
        <p>Dear ${employeeName},</p>
        <p>Your enterprise employee account has been created. Here are your credentials:</p>
        <ul>
          <li><strong>Email:</strong> ${email}</li>
          <li><strong>Temporary Password:</strong> ${tempPass}</li>
        </ul>
        <p>Please log in and update your password immediately.</p>
        <a href="http://localhost:5173/login" style="display: inline-block; padding: 10px 20px; background-color: #4f46e5; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;">Log In to Portal</a>
      </div>
    `;
  }

  public static renderLeaveStatusTemplate(employeeName: string, leaveType: string, status: string, startDate: string, endDate: string): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #4f46e5;">Leave Request Update</h2>
        <p>Dear ${employeeName},</p>
        <p>Your leave application for <strong>${leaveType}</strong> from <strong>${startDate}</strong> to <strong>${endDate}</strong> has been <strong>${status}</strong>.</p>
        <p>View your updated leave balance in your self-service portal.</p>
      </div>
    `;
  }
}
