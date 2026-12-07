export interface SalaryComponentsInput {
  basicSalary: number;
  hraPercentage?: number;
  specialAllowancePercentage?: number;
  conveyance?: number;
  medicalAllowance?: number;
  customAllowances?: { name: string; amount: number }[];
  customDeductions?: { name: string; amount: number }[];
  bonus?: number;
  overtimeHours?: number;
  overtimeHourlyRate?: number;
  unpaidDays?: number;
  totalWorkingDaysInMonth?: number;
}

export interface PayrollCalculationResult {
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  conveyance: number;
  medicalAllowance: number;
  otherAllowancesTotal: number;
  grossSalary: number;
  providentFund: number;
  incomeTax: number;
  employeeStateInsurance: number;
  professionalTax: number;
  lossOfPayDeduction: number;
  otherDeductionsTotal: number;
  totalDeductions: number;
  bonus: number;
  overtimePay: number;
  netSalary: number;
  breakdown: {
    earnings: { name: string; amount: number }[];
    deductions: { name: string; amount: number }[];
  };
}

export class PayrollEngine {
  public static calculate(input: SalaryComponentsInput): PayrollCalculationResult {
    const basic = Math.max(0, input.basicSalary);
    const hraRate = input.hraPercentage ?? 40;
    const specialRate = input.specialAllowancePercentage ?? 15;

    const hra = Math.round((basic * hraRate) / 100);
    const specialAllowance = Math.round((basic * specialRate) / 100);
    const conveyance = Math.max(0, input.conveyance ?? 1600);
    const medicalAllowance = Math.max(0, input.medicalAllowance ?? 1250);

    let otherAllowancesTotal = 0;
    const earningsBreakdown: { name: string; amount: number }[] = [
      { name: "Basic Salary", amount: basic },
      { name: "House Rent Allowance (HRA)", amount: hra },
      { name: "Special Allowance", amount: specialAllowance },
      { name: "Conveyance Allowance", amount: conveyance },
      { name: "Medical Allowance", amount: medicalAllowance },
    ];

    if (input.customAllowances && input.customAllowances.length > 0) {
      for (const item of input.customAllowances) {
        otherAllowancesTotal += Math.max(0, item.amount);
        earningsBreakdown.push({ name: item.name, amount: Math.max(0, item.amount) });
      }
    }

    const bonus = Math.max(0, input.bonus ?? 0);
    if (bonus > 0) {
      earningsBreakdown.push({ name: "Performance Bonus", amount: bonus });
    }

    const overtimeHours = Math.max(0, input.overtimeHours ?? 0);
    const overtimeRate = Math.max(0, input.overtimeHourlyRate ?? 0);
    const overtimePay = Math.round(overtimeHours * overtimeRate);
    if (overtimePay > 0) {
      earningsBreakdown.push({ name: `Overtime (${overtimeHours} hrs)`, amount: overtimePay });
    }

    const grossSalary = basic + hra + specialAllowance + conveyance + medicalAllowance + otherAllowancesTotal + bonus + overtimePay;

    // Deductions
    // Provident Fund (typically 12% of basic up to cap)
    const pf = Math.round(Math.min(basic, 15000) * 0.12);

    // ESI (if gross <= 21000, 0.75% of gross)
    const esi = grossSalary <= 21000 ? Math.round(grossSalary * 0.0075) : 0;

    // Professional Tax (standard slab approx 200/mo)
    const pt = grossSalary > 15000 ? 200 : grossSalary > 10000 ? 150 : 0;

    // Loss of Pay (LOP)
    const workingDays = Math.max(1, input.totalWorkingDaysInMonth ?? 30);
    const unpaidDays = Math.max(0, input.unpaidDays ?? 0);
    const dailyRate = grossSalary / workingDays;
    const lossOfPayDeduction = Math.round(dailyRate * unpaidDays);

    // Income Tax estimate (progressive simplified)
    const annualizedGross = grossSalary * 12;
    let annualTax = 0;
    if (annualizedGross > 1500000) {
      annualTax = (annualizedGross - 1500000) * 0.3 + 150000;
    } else if (annualizedGross > 1000000) {
      annualTax = (annualizedGross - 1000000) * 0.2 + 50000;
    } else if (annualizedGross > 500000) {
      annualTax = (annualizedGross - 500000) * 0.1;
    }
    const monthlyIncomeTax = Math.round(annualTax / 12);

    let otherDeductionsTotal = 0;
    const deductionsBreakdown: { name: string; amount: number }[] = [
      { name: "Provident Fund (PF)", amount: pf },
      { name: "Income Tax / TDS", amount: monthlyIncomeTax },
      { name: "Professional Tax (PT)", amount: pt },
    ];

    if (esi > 0) {
      deductionsBreakdown.push({ name: "Employee State Insurance (ESI)", amount: esi });
    }

    if (lossOfPayDeduction > 0) {
      deductionsBreakdown.push({ name: `Loss of Pay (${unpaidDays} days)`, amount: lossOfPayDeduction });
    }

    if (input.customDeductions && input.customDeductions.length > 0) {
      for (const item of input.customDeductions) {
        otherDeductionsTotal += Math.max(0, item.amount);
        deductionsBreakdown.push({ name: item.name, amount: Math.max(0, item.amount) });
      }
    }

    const totalDeductions = pf + monthlyIncomeTax + esi + pt + lossOfPayDeduction + otherDeductionsTotal;
    const netSalary = Math.max(0, grossSalary - totalDeductions);

    return {
      basicSalary: basic,
      hra,
      specialAllowance,
      conveyance,
      medicalAllowance,
      otherAllowancesTotal,
      grossSalary,
      providentFund: pf,
      incomeTax: monthlyIncomeTax,
      employeeStateInsurance: esi,
      professionalTax: pt,
      lossOfPayDeduction,
      otherDeductionsTotal,
      totalDeductions,
      bonus,
      overtimePay,
      netSalary,
      breakdown: {
        earnings: earningsBreakdown,
        deductions: deductionsBreakdown,
      },
    };
  }
}
