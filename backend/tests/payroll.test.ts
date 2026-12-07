import { describe, it, expect } from "vitest";
import { PayrollEngine } from "../src/utils/payrollEngine.js";

describe("Payroll Engine Calculations", () => {
  it("should accurately compute gross, tax, PF, and net salary", () => {
    const result = PayrollEngine.calculate({
      basicSalary: 5000,
      hraPercentage: 40,
      specialAllowancePercentage: 15,
      conveyance: 1600,
      medicalAllowance: 1250,
      bonus: 1000,
    });

    expect(result.basicSalary).toBe(5000);
    expect(result.hra).toBe(2000); // 40% of 5000
    expect(result.specialAllowance).toBe(750); // 15% of 5000
    expect(result.grossSalary).toBe(5000 + 2000 + 750 + 1600 + 1250 + 1000);
    expect(result.providentFund).toBe(600); // 12% of 5000
    expect(result.netSalary).toBe(result.grossSalary - result.totalDeductions);
    expect(result.breakdown.earnings.length).toBeGreaterThan(4);
    expect(result.breakdown.deductions.length).toBeGreaterThan(2);
  });

  it("should clamp LOP unpaidDays to working days and handle non-finite inputs safely", () => {
    const result = PayrollEngine.calculate({
      basicSalary: 10000,
      conveyance: 0,
      medicalAllowance: 0,
      hraPercentage: 0,
      specialAllowancePercentage: 0,
      unpaidDays: 45,
      totalWorkingDaysInMonth: 30,
      customAllowances: [{ name: "Shift", amount: Number.NaN }],
    });

    expect(result.grossSalary).toBe(10000);
    expect(result.lossOfPayDeduction).toBe(10000);
    expect(Number.isNaN(result.netSalary)).toBe(false);
    expect(result.netSalary).toBe(0);
  });

  it("should apply ESI only when gross <= 21000 and compute high-bracket tax", () => {
    const lowEarn = PayrollEngine.calculate({
      basicSalary: 10000,
      hraPercentage: 40,
      specialAllowancePercentage: 10,
      conveyance: 1000,
      medicalAllowance: 1000,
    });
    expect(lowEarn.grossSalary).toBe(17000);
    expect(lowEarn.employeeStateInsurance).toBe(Math.round(17000 * 0.0075));
    expect(lowEarn.professionalTax).toBe(200);

    const highEarn = PayrollEngine.calculate({
      basicSalary: 100000,
      hraPercentage: 40,
      specialAllowancePercentage: 15,
    });
    expect(highEarn.employeeStateInsurance).toBe(0);
    expect(highEarn.providentFund).toBe(1800); // capped at 15000 basic * 12%
    expect(highEarn.incomeTax).toBeGreaterThan(0);
  });
});
