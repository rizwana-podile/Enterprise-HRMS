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

  it("should classify short punches as HALF_DAY or ABSENT and detect early departure", () => {
    const halfDay = AttendanceEngine.calculate({
      checkIn: new Date(2026, 2, 10, 9, 0, 0),
      checkOut: new Date(2026, 2, 10, 13, 30, 0),
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      expectedWorkHours: 8,
    });
    expect(halfDay.status).toBe("HALF_DAY");
    expect(halfDay.isEarlyDeparture).toBe(true);
    expect(halfDay.earlyDepartureMinutes).toBe(270);

    const absent = AttendanceEngine.calculate({
      checkIn: new Date(2026, 2, 10, 9, 0, 0),
      checkOut: new Date(2026, 2, 10, 10, 0, 0),
      shiftStartTime: "09:00",
      shiftEndTime: "18:00",
      expectedWorkHours: 8,
    });
    expect(absent.status).toBe("ABSENT");
  });

  it("should reject invalid timestamps, reversed checkOut, and malformed shift times", () => {
    expect(() =>
      AttendanceEngine.calculate({
        checkIn: new Date("invalid"),
        shiftStartTime: "09:00",
        shiftEndTime: "18:00",
      })
    ).toThrow(/Invalid checkIn/);

    expect(() =>
      AttendanceEngine.calculate({
        checkIn: new Date(2026, 2, 10, 10, 0, 0),
        checkOut: new Date(2026, 2, 10, 9, 0, 0),
        shiftStartTime: "09:00",
        shiftEndTime: "18:00",
      })
    ).toThrow(/earlier than checkIn/);

    expect(() =>
      AttendanceEngine.calculate({
        checkIn: new Date(2026, 2, 10, 9, 0, 0),
        shiftStartTime: "25:99",
        shiftEndTime: "18:00",
      })
    ).toThrow(/Invalid shift time/);
  });
});
