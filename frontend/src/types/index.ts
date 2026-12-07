export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ORG_ADMIN = "ORG_ADMIN",
  HR_ADMIN = "HR_ADMIN",
  HR_MANAGER = "HR_MANAGER",
  DEPARTMENT_MANAGER = "DEPARTMENT_MANAGER",
  TEAM_LEAD = "TEAM_LEAD",
  RECRUITER = "RECRUITER",
  PAYROLL_ADMIN = "PAYROLL_ADMIN",
  FINANCE_MANAGER = "FINANCE_MANAGER",
  EMPLOYEE = "EMPLOYEE",
  CANDIDATE = "CANDIDATE",
  AUDITOR = "AUDITOR",
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  status: string;
  lastLoginAt?: string;
  organizationId?: string;
  employeeId?: string;
}

export interface Organization {
  _id: string;
  name: string;
  code: string;
  industry: string;
  domain: string;
  currency: string;
  timezone: string;
  workingDays: string[];
  settings: {
    standardDailyWorkHours: number;
    allowEmployeeCheckIn: boolean;
  };
}

export interface Department {
  _id: string;
  name: string;
  code: string;
  budget?: number;
  managerId?: any;
}

export interface Designation {
  _id: string;
  title: string;
  code: string;
  jobLevel: string;
  minSalary: number;
  maxSalary: number;
}

export interface Employee {
  _id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  departmentId?: Department;
  designationId?: Designation;
  managerId?: Employee;
  joiningDate: string;
  employmentType: string;
  employmentStatus: string;
  skills: string[];
  bankDetails?: {
    bankName: string;
    accountNumber: string;
    routingOrIfsc: string;
  };
}

export interface Attendance {
  _id: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  totalWorkHours: number;
  status: string;
  isLate: boolean;
  lateMinutes: number;
  isOvertime: boolean;
}

export interface LeaveBalance {
  _id: string;
  leaveTypeId: {
    _id: string;
    name: string;
    code: string;
  };
  totalAllocated: number;
  usedDays: number;
  pendingDays: number;
  remainingDays: number;
}

export interface LeaveRequest {
  _id: string;
  employeeId: Employee;
  leaveTypeId: {
    _id: string;
    name: string;
    code: string;
  };
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: string;
  managerComment?: string;
  hrComment?: string;
}

export interface JobRequisition {
  _id: string;
  requisitionCode: string;
  title: string;
  description: string;
  requirements: string[];
  skillsRequired: string[];
  minSalary: number;
  maxSalary: number;
  openingsCount: number;
  hiredCount: number;
  status: string;
  postedDate?: string;
}

export interface Candidate {
  _id: string;
  candidateCode: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  skills: string[];
  experienceYears: number;
  stage: string;
  rating?: number;
  jobRequisitionId: JobRequisition;
}

export interface PayrollCycle {
  _id: string;
  cycleName: string;
  month: number;
  year: number;
  totalEmployees: number;
  totalGrossPay: number;
  totalDeductions: number;
  totalNetPay: number;
  status: string;
}

export interface Payslip {
  _id: string;
  payslipNumber: string;
  month: number;
  year: number;
  paymentDate: string;
  basicSalary: number;
  hra: number;
  specialAllowance: number;
  grossSalary: number;
  providentFund: number;
  incomeTax: number;
  totalDeductions: number;
  netSalary: number;
  paymentStatus: string;
  earningsBreakdown: { name: string; amount: number }[];
  deductionsBreakdown: { name: string; amount: number }[];
}

export interface Asset {
  _id: string;
  assetCode: string;
  name: string;
  category: string;
  brand: string;
  modelName: string;
  serialNumber: string;
  status: string;
  currentEmployeeId?: Employee;
}

export interface ExpenseClaim {
  _id: string;
  claimCode: string;
  category: string;
  amount: number;
  currency: string;
  expenseDate: string;
  merchantName: string;
  description: string;
  status: string;
  receiptUrl?: string;
}

export interface HelpdeskTicket {
  _id: string;
  ticketCode: string;
  category: string;
  priority: string;
  status: string;
  subject: string;
  description: string;
  createdAt: string;
  messages: {
    senderName: string;
    senderRole: string;
    message: string;
    timestamp: string;
  }[];
}

export interface Announcement {
  _id: string;
  title: string;
  content: string;
  priority: string;
  publishDate: string;
}

export interface CompanyPolicy {
  _id: string;
  title: string;
  code: string;
  category: string;
  content: string;
  version: string;
  effectiveDate: string;
  isMandatoryAcknowledgment: boolean;
  acknowledgments: { employeeId: string; acknowledgedAt: string }[];
}
