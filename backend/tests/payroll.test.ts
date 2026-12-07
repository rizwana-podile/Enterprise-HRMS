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
});
