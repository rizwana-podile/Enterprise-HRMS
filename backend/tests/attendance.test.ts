import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { AttendanceEngine } from "../src/utils/attendanceEngine.js";

describe("Attendance Engine Calculation Tests", () => {
  it("should mark punch as late if past grace period", () => {
    const checkIn = new Date(2026, 2, 10, 9, 30, 0);
    const result = AttendanceEngine.calculate({
      checkIn,
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      graceMinutes: 15,
    });

    expect(result.isLate).toBe(true);
    expect(result.lateMinutes).toBeGreaterThan(0);
  });

  it("should mark on-time punch correctly", () => {
    const checkIn = new Date(2026, 2, 10, 8, 55, 0);
    const result = AttendanceEngine.calculate({
      checkIn,
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      graceMinutes: 15,
    });

    expect(result.isLate).toBe(false);
    expect(result.lateMinutes).toBe(0);
  });

  it("should compute overtime when working hours exceed expected duration", () => {
    const checkIn = new Date(2026, 2, 10, 9, 0, 0);
    const checkOut = new Date(2026, 2, 10, 19, 30, 0); // 10.5 hrs

    const result = AttendanceEngine.calculate({
      checkIn,
      checkOut,
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      expectedWorkHours: 8,
    });

    expect(result.totalHours).toBe(10.5);
    expect(result.isOvertime).toBe(true);
    expect(result.overtimeMinutes).toBe(150); // 2.5 hrs = 150 mins
    expect(result.status).toBe("PRESENT");
  });
});
