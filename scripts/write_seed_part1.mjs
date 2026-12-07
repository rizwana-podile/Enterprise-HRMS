import { resetSeed, appendSeed } from "./seed_builder.mjs";

resetSeed();

appendSeed(`
import mongoose from "mongoose";
import { connectDatabase, disconnectDatabase } from "./connection.js";
import {
  User, Organization, Branch, Department, Team, Designation, Employee,
  JobRequisition, Candidate, Interview, OfferLetter, Onboarding,
  Attendance, AttendanceCorrection, LeaveType, LeaveBalance, LeaveRequest,
  Shift, ShiftAssignment, ShiftSwapRequest, SalaryStructure, EmployeeSalary,
  PayrollCycle, Payslip, PerformanceCycle, Goal, AppraisalReview,
  TrainingCourse, TrainingEnrollment, Asset, AssetAssignment, ExpenseClaim,
  TravelRequest, DocumentRecord, HelpdeskTicket, Announcement, CompanyPolicy,
  Notification, AuditLog
} from "../models/index.js";
import { hashPassword } from "../utils/password.js";
import { UserRole } from "../config/index.js";
import { PayrollEngine } from "../utils/payrollEngine.js";

async function seed() {
  try {
    await connectDatabase();
    console.log("[Seed] Connected to MongoDB. Clearing existing collections...");

    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
    console.log("[Seed] Collections cleared.");

    const defaultPassword = "Password123!";
    const passwordHash = await hashPassword(defaultPassword);

    console.log("[Seed] Creating Organizations...");
    const acmeOrg = await Organization.create({
      name: "Acme Global Enterprise",
      code: "ACME",
      legalName: "Acme Global Technologies Inc.",
      industry: "Information Technology & Services",
      domain: "acmeglobal.com",
      taxId: "US-EIN-987654321",
      email: "contact@acmeglobal.com",
      phone: "+1-800-555-0199",
      address: { street: "450 Lexington Avenue", city: "New York", state: "NY", country: "USA", postalCode: "10017" },
      currency: "USD",
      timezone: "America/New_York",
      workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      status: "ACTIVE",
    });

    await Organization.create({
      name: "TechNova Innovations",
      code: "TECHNOVA",
      legalName: "TechNova Software Labs Ltd.",
      industry: "Cloud & AI Software",
      domain: "technova.io",
      email: "hello@technova.io",
      address: { street: "100 Pine Street", city: "San Francisco", state: "CA", country: "USA", postalCode: "94111" },
      currency: "USD",
      timezone: "America/Los_Angeles",
      status: "ACTIVE",
    });

    console.log("[Seed] Creating Branches...");
    const nyHq = await Branch.create({
      organizationId: acmeOrg._id,
      name: "New York Global HQ",
      code: "NYC-HQ",
      email: "ny@acmeglobal.com",
      address: { street: "450 Lexington Ave", city: "New York", state: "NY", country: "USA", postalCode: "10017" },
      status: "ACTIVE",
    });

    const sfBranch = await Branch.create({
      organizationId: acmeOrg._id,
      name: "San Francisco Tech Hub",
      code: "SFO-LAB",
      email: "sf@acmeglobal.com",
      address: { street: "500 Howard Street", city: "San Francisco", state: "CA", country: "USA", postalCode: "94105" },
      status: "ACTIVE",
    });

    console.log("[Seed] Creating Departments...");
    const deptExec = await Department.create({ organizationId: acmeOrg._id, branchId: nyHq._id, name: "Executive Leadership", code: "EXEC", budget: 1500000 });
    const deptEng = await Department.create({ organizationId: acmeOrg._id, branchId: sfBranch._id, name: "Engineering", code: "ENG", budget: 4500000 });
    const deptProduct = await Department.create({ organizationId: acmeOrg._id, branchId: sfBranch._id, name: "Product & Design", code: "PROD", budget: 1800000 });
    const deptHr = await Department.create({ organizationId: acmeOrg._id, branchId: nyHq._id, name: "Human Resources", code: "HR", budget: 950000 });
    const deptFinance = await Department.create({ organizationId: acmeOrg._id, branchId: nyHq._id, name: "Finance & Accounting", code: "FIN", budget: 1200000 });
    const deptSales = await Department.create({ organizationId: acmeOrg._id, branchId: nyHq._id, name: "Sales & Marketing", code: "SALES", budget: 2800000 });
    const deptLegal = await Department.create({ organizationId: acmeOrg._id, branchId: nyHq._id, name: "Legal & Compliance", code: "LEGAL", budget: 850000 });

    console.log("[Seed] Creating Designations...");
    const desigCeo = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptExec._id, title: "Chief Executive Officer", code: "CEO", jobLevel: "EXEC", minSalary: 300000, maxSalary: 550000 });
    const desigVpEng = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptEng._id, title: "VP of Engineering", code: "VP-ENG", jobLevel: "L6", minSalary: 220000, maxSalary: 350000 });
    const desigEngMgr = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptEng._id, title: "Engineering Manager", code: "ENG-MGR", jobLevel: "L5", minSalary: 160000, maxSalary: 220000 });
    const desigSrDev = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptEng._id, title: "Senior Full Stack Engineer", code: "SR-SWE", jobLevel: "L4", minSalary: 130000, maxSalary: 175000 });
    const desigDev = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptEng._id, title: "Software Engineer", code: "SWE", jobLevel: "L3", minSalary: 95000, maxSalary: 135000 });
    const desigHrDir = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptHr._id, title: "Director of Human Resources", code: "HR-DIR", jobLevel: "L6", minSalary: 180000, maxSalary: 240000 });
    const desigHrMgr = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptHr._id, title: "HR Manager", code: "HR-MGR", jobLevel: "L4", minSalary: 110000, maxSalary: 145000 });
    const desigRecruiter = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptHr._id, title: "Technical Recruiter", code: "TECH-REC", jobLevel: "L3", minSalary: 85000, maxSalary: 120000 });
    const desigFinMgr = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptFinance._id, title: "Finance Manager", code: "FIN-MGR", jobLevel: "L4", minSalary: 120000, maxSalary: 160000 });
    const desigPayrollAdmin = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptFinance._id, title: "Payroll Administrator", code: "PAY-ADM", jobLevel: "L3", minSalary: 85000, maxSalary: 115000 });
    const desigAuditor = await Designation.create({ organizationId: acmeOrg._id, departmentId: deptLegal._id, title: "Compliance Auditor", code: "AUDITOR", jobLevel: "L4", minSalary: 105000, maxSalary: 140000 });

    const generalShift = await Shift.create({
      organizationId: acmeOrg._id,
      name: "Standard Day Shift",
      code: "SH-DAY",
      startTime: "09:00",
      endTime: "18:00",
      graceMinutes: 15,
      breakDurationMinutes: 60,
    });

    const ltAnnual = await LeaveType.create({ organizationId: acmeOrg._id, name: "Annual Leave", code: "AL", defaultDaysPerYear: 20, isCarryForward: true, isPaid: true });
    const ltSick = await LeaveType.create({ organizationId: acmeOrg._id, name: "Sick Leave", code: "SL", defaultDaysPerYear: 12, isPaid: true });
    const ltCasual = await LeaveType.create({ organizationId: acmeOrg._id, name: "Casual Leave", code: "CL", defaultDaysPerYear: 10, isPaid: true });

    const standardStructure = await SalaryStructure.create({
      organizationId: acmeOrg._id,
      name: "Standard Corporate Structure",
      code: "SAL-STD",
      basicPercentage: 50,
      hraPercentage: 40,
      specialAllowancePercentage: 15,
      conveyanceAmount: 1600,
      medicalAmount: 1250,
      pfPercentage: 12,
      esiPercentage: 0.75,
      ptAmount: 200,
    });
`);
console.log("Part 1 written.");
