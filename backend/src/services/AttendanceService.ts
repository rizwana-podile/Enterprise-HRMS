import { Attendance, IAttendance, AttendanceCorrection, IAttendanceCorrection, Shift } from "../models/index.js";
import { AttendanceEngine } from "../utils/attendanceEngine.js";
import { ApiError } from "../middleware/errorHandler.js";

export class AttendanceService {
  public static async checkIn(empId: string, orgId: string, ip?: string, notes?: string): Promise<IAttendance> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existing = await Attendance.findOne({ employeeId: empId, organizationId: orgId, date: today });
    if (existing && existing.checkIn) {
      throw ApiError.badRequest("Employee has already checked in today");
    }

    const now = new Date();
    // Fetch default shift or 09:00 - 18:00
    const shift = await Shift.findOne({ organizationId: orgId, status: "ACTIVE" });
    const shiftStart = shift ? shift.startTime : "09:00";
    const grace = shift ? shift.graceMinutes : 15;

    const calc = AttendanceEngine.calculate({
      checkIn: now,
      shiftStartTime: shiftStart,
      shiftEndTime: shift ? shift.endTime : "18:00",
      graceMinutes: grace,
    });

    return Attendance.create({
      organizationId: orgId,
      employeeId: empId,
      date: today,
      checkIn: now,
      shiftId: shift?._id,
      isLate: calc.isLate,
      lateMinutes: calc.lateMinutes,
      status: "PRESENT",
      checkInIp: ip,
      checkInNotes: notes,
    });
  }

  public static async checkOut(empId: string, orgId: string, ip?: string): Promise<IAttendance> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const record = await Attendance.findOne({ employeeId: empId, organizationId: orgId, date: today });
    if (!record || !record.checkIn) {
      throw ApiError.badRequest("Cannot check out without an active check-in record for today");
    }

    if (record.checkOut) {
      throw ApiError.badRequest("Employee has already checked out today");
    }

    const now = new Date();
    const shift = record.shiftId ? await Shift.findById(record.shiftId) : null;
    const shiftStart = shift ? shift.startTime : "09:00";
    const shiftEnd = shift ? shift.endTime : "18:00";
    const grace = shift ? shift.graceMinutes : 15;

    const calc = AttendanceEngine.calculate({
      checkIn: record.checkIn,
      checkOut: now,
      shiftStartTime: shiftStart,
      shiftEndTime: shiftEnd,
      graceMinutes: grace,
    });

    record.checkOut = now;
    record.checkOutIp = ip;
    record.totalWorkMinutes = calc.totalMinutes;
    record.totalWorkHours = calc.totalHours;
    record.isEarlyDeparture = calc.isEarlyDeparture;
    record.earlyDepartureMinutes = calc.earlyDepartureMinutes;
    record.isOvertime = calc.isOvertime;
    record.overtimeMinutes = calc.overtimeMinutes;
    record.status = calc.status;

    await record.save();
    return record;
  }

  public static async getTodayStatus(empId: string, orgId: string): Promise<IAttendance | null> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Attendance.findOne({ employeeId: empId, organizationId: orgId, date: today }).populate("shiftId");
  }

  public static async getHistory(
    empId: string,
    orgId: string,
    month?: number,
    year?: number
  ): Promise<IAttendance[]> {
    const query: any = { employeeId: empId, organizationId: orgId };
    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end = new Date(year, month, 0, 23, 59, 59);
      query.date = { $gte: start, $lte: end };
    }
    return Attendance.find(query).populate("shiftId").sort({ date: -1 });
  }

  public static async getOrgAttendance(
    orgId: string,
    date: Date,
    departmentId?: string
  ): Promise<any[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    return Attendance.find({ organizationId: orgId, date: startOfDay })
      .populate({
        path: "employeeId",
        match: departmentId ? { departmentId } : {},
        populate: { path: "departmentId designationId" },
      })
      .populate("shiftId");
  }

  // Corrections
  public static async requestCorrection(data: Partial<IAttendanceCorrection>): Promise<IAttendanceCorrection> {
    return AttendanceCorrection.create(data);
  }

  public static async getCorrections(orgId: string, status?: string): Promise<IAttendanceCorrection[]> {
    const query: any = { organizationId: orgId };
    if (status) query.status = status;
    return AttendanceCorrection.find(query).populate("employeeId attendanceId reviewedBy").sort({ createdAt: -1 });
  }

  public static async reviewCorrection(
    id: string,
    status: "APPROVED" | "REJECTED",
    reviewerId: string,
    comment?: string
  ): Promise<IAttendanceCorrection> {
    const corr = await AttendanceCorrection.findById(id);
    if (!corr) throw ApiError.notFound("Correction request not found");

    corr.status = status;
    corr.reviewedBy = reviewerId as any;
    corr.reviewedAt = new Date();
    corr.reviewerComment = comment;
    await corr.save();

    if (status === "APPROVED" && corr.attendanceId) {
      await Attendance.findByIdAndUpdate(corr.attendanceId, {
        checkIn: corr.requestedCheckIn,
        checkOut: corr.requestedCheckOut,
        status: "PRESENT",
      });
    }

    return corr;
  }
}
