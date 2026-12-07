export interface PunchCalculationInput {
  checkIn: Date;
  checkOut?: Date;
  shiftStartTime: string; // "09:00"
  shiftEndTime: string;   // "18:00"
  graceMinutes?: number;  // 15
  expectedWorkHours?: number; // 8
}

export interface PunchCalculationResult {
  totalMinutes: number;
  totalHours: number;
  isLate: boolean;
  lateMinutes: number;
  isEarlyDeparture: boolean;
  earlyDepartureMinutes: number;
  isOvertime: boolean;
  overtimeMinutes: number;
  status: "PRESENT" | "HALF_DAY" | "ABSENT";
}

export class AttendanceEngine {
  public static calculate(input: PunchCalculationInput): PunchCalculationResult {
    const checkIn = new Date(input.checkIn);
    const graceMinutes = input.graceMinutes ?? 15;
    const expectedHours = input.expectedWorkHours ?? 8;

    const [startH, startM] = input.shiftStartTime.split(":").map(Number);
    const shiftStart = new Date(checkIn);
    shiftStart.setHours(startH, startM, 0, 0);

    const shiftStartWithGrace = new Date(shiftStart.getTime() + graceMinutes * 60 * 1000);

    let lateMinutes = 0;
    let isLate = false;
    if (checkIn.getTime() > shiftStartWithGrace.getTime()) {
      isLate = true;
      lateMinutes = Math.round((checkIn.getTime() - shiftStart.getTime()) / (1000 * 60));
    }

    if (!input.checkOut) {
      return {
        totalMinutes: 0,
        totalHours: 0,
        isLate,
        lateMinutes,
        isEarlyDeparture: false,
        earlyDepartureMinutes: 0,
        isOvertime: false,
        overtimeMinutes: 0,
        status: "PRESENT",
      };
    }

    const checkOut = new Date(input.checkOut);
    const totalMinutes = Math.max(0, Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60)));
    const totalHours = parseFloat((totalMinutes / 60).toFixed(2));

    const [endH, endM] = input.shiftEndTime.split(":").map(Number);
    const shiftEnd = new Date(checkIn);
    shiftEnd.setHours(endH, endM, 0, 0);

    let earlyDepartureMinutes = 0;
    let isEarlyDeparture = false;
    if (checkOut.getTime() < shiftEnd.getTime()) {
      isEarlyDeparture = true;
      earlyDepartureMinutes = Math.round((shiftEnd.getTime() - checkOut.getTime()) / (1000 * 60));
    }

    const expectedMinutes = expectedHours * 60;
    let isOvertime = false;
    let overtimeMinutes = 0;
    if (totalMinutes > expectedMinutes) {
      isOvertime = true;
      overtimeMinutes = totalMinutes - expectedMinutes;
    }

    let status: "PRESENT" | "HALF_DAY" | "ABSENT" = "PRESENT";
    if (totalHours >= 4 && totalHours < expectedHours - 1) {
      status = "HALF_DAY";
    }

    return {
      totalMinutes,
      totalHours,
      isLate,
      lateMinutes,
      isEarlyDeparture,
      earlyDepartureMinutes,
      isOvertime,
      overtimeMinutes,
      status,
    };
  }
}
