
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

    console.log("[Seed] Creating 12 Role Demo Users & Employees...");

    async function createDemoUserAndEmployee(params: {
      email: string;
      role: UserRole;
      firstName: string;
      lastName: string;
      code: string;
      deptId: mongoose.Types.ObjectId;
      desigId: mongoose.Types.ObjectId;
      branchId: mongoose.Types.ObjectId;
      monthlyGross: number;
      managerId?: mongoose.Types.ObjectId;
    }) {
      const user = await User.create({
        email: params.email.toLowerCase(),
        passwordHash,
        role: params.role,
        organizationId: acmeOrg._id,
        status: "ACTIVE",
      });

      const employee = await Employee.create({
        organizationId: acmeOrg._id,
        branchId: params.branchId,
        departmentId: params.deptId,
        designationId: params.desigId,
        managerId: params.managerId,
        userId: user._id,
        employeeCode: params.code,
        firstName: params.firstName,
        lastName: params.lastName,
        email: params.email.toLowerCase(),
        phone: "+1-555-0100",
        dateOfBirth: new Date(1990, 4, 15),
        gender: "MALE",
        joiningDate: new Date(2023, 0, 15),
        employmentType: "FULL_TIME",
        employmentStatus: "ACTIVE",
        workSchedule: { shiftId: generalShift._id, weeklyOffDays: ["Saturday", "Sunday"] },
        bankDetails: { bankName: "Chase", accountName: params.firstName + " " + params.lastName, accountNumber: "1234567890", routingOrIfsc: "021000021" },
        taxDetails: { taxIdentificationNumber: "TAX-12345", ssnOrPan: "XXX-XX-1234" },
        skills: ["Engineering", "Leadership", "Enterprise SaaS"],
      });

      user.employeeId = employee._id;
      await user.save();

      await LeaveBalance.create({ organizationId: acmeOrg._id, employeeId: employee._id, leaveTypeId: ltAnnual._id, year: 2026, totalAllocated: 20, usedDays: 3, pendingDays: 1, remainingDays: 16 });
      await LeaveBalance.create({ organizationId: acmeOrg._id, employeeId: employee._id, leaveTypeId: ltSick._id, year: 2026, totalAllocated: 12, usedDays: 2, pendingDays: 0, remainingDays: 10 });
      await LeaveBalance.create({ organizationId: acmeOrg._id, employeeId: employee._id, leaveTypeId: ltCasual._id, year: 2026, totalAllocated: 10, usedDays: 1, pendingDays: 0, remainingDays: 9 });

      await EmployeeSalary.create({
        organizationId: acmeOrg._id,
        employeeId: employee._id,
        salaryStructureId: standardStructure._id,
        annualCtc: params.monthlyGross * 12,
        monthlyGross: params.monthlyGross,
        effectiveFrom: new Date(2025, 0, 1),
      });

      return { user, employee };
    }

    const superAdminUser = await User.create({ email: "superadmin@enterprisehrms.internal", passwordHash, role: UserRole.SUPER_ADMIN, status: "ACTIVE" });
    const orgAdmin = await createDemoUserAndEmployee({ email: "orgadmin@acmeglobal.com", role: UserRole.ORG_ADMIN, firstName: "Victoria", lastName: "Sterling", code: "EMP-001", deptId: deptExec._id, desigId: desigCeo._id, branchId: nyHq._id, monthlyGross: 25000 });
    deptExec.managerId = orgAdmin.employee._id; await deptExec.save();

    const hrAdmin = await createDemoUserAndEmployee({ email: "hradmin@acmeglobal.com", role: UserRole.HR_ADMIN, firstName: "Eleanor", lastName: "Vance", code: "EMP-002", deptId: deptHr._id, desigId: desigHrDir._id, branchId: nyHq._id, monthlyGross: 18000, managerId: orgAdmin.employee._id });
    deptHr.managerId = hrAdmin.employee._id; await deptHr.save();

    const hrManager = await createDemoUserAndEmployee({ email: "hrmanager@acmeglobal.com", role: UserRole.HR_MANAGER, firstName: "Marcus", lastName: "Brody", code: "EMP-003", deptId: deptHr._id, desigId: desigHrMgr._id, branchId: nyHq._id, monthlyGross: 11000, managerId: hrAdmin.employee._id });
    const manager = await createDemoUserAndEmployee({ email: "manager@acmeglobal.com", role: UserRole.DEPARTMENT_MANAGER, firstName: "David", lastName: "Chen", code: "EMP-004", deptId: deptEng._id, desigId: desigEngMgr._id, branchId: sfBranch._id, monthlyGross: 16000, managerId: orgAdmin.employee._id });
    deptEng.managerId = manager.employee._id; await deptEng.save();

    const teamLead = await createDemoUserAndEmployee({ email: "teamlead@acmeglobal.com", role: UserRole.TEAM_LEAD, firstName: "Sarah", lastName: "Jenkins", code: "EMP-005", deptId: deptEng._id, desigId: desigSrDev._id, branchId: sfBranch._id, monthlyGross: 14000, managerId: manager.employee._id });
    const recruiter = await createDemoUserAndEmployee({ email: "recruiter@acmeglobal.com", role: UserRole.RECRUITER, firstName: "Chloe", lastName: "Bennett", code: "EMP-006", deptId: deptHr._id, desigId: desigRecruiter._id, branchId: nyHq._id, monthlyGross: 9500, managerId: hrManager.employee._id });
    const payrollAdmin = await createDemoUserAndEmployee({ email: "payroll@acmeglobal.com", role: UserRole.PAYROLL_ADMIN, firstName: "Arthur", lastName: "Pendleton", code: "EMP-007", deptId: deptFinance._id, desigId: desigPayrollAdmin._id, branchId: nyHq._id, monthlyGross: 9000, managerId: hrAdmin.employee._id });
    const financeManager = await createDemoUserAndEmployee({ email: "finance@acmeglobal.com", role: UserRole.FINANCE_MANAGER, firstName: "Richard", lastName: "Goldman", code: "EMP-008", deptId: deptFinance._id, desigId: desigFinMgr._id, branchId: nyHq._id, monthlyGross: 13500, managerId: orgAdmin.employee._id });
    deptFinance.managerId = financeManager.employee._id; await deptFinance.save();

    const employeeUser = await createDemoUserAndEmployee({ email: "employee@acmeglobal.com", role: UserRole.EMPLOYEE, firstName: "Alex", lastName: "Morgan", code: "EMP-010", deptId: deptEng._id, desigId: desigDev._id, branchId: sfBranch._id, monthlyGross: 8500, managerId: teamLead.employee._id });
    await User.create({ email: "candidate@example.com", passwordHash, role: UserRole.CANDIDATE, organizationId: acmeOrg._id, status: "ACTIVE" });
    const auditor = await createDemoUserAndEmployee({ email: "auditor@acmeglobal.com", role: UserRole.AUDITOR, firstName: "Frank", lastName: "Castiglione", code: "EMP-012", deptId: deptLegal._id, desigId: desigAuditor._id, branchId: nyHq._id, monthlyGross: 11500, managerId: orgAdmin.employee._id });

    console.log("[Seed] Creating Attendance Records...");
    const now = new Date();
    for (let dayOffset = 14; dayOffset >= 0; dayOffset--) {
      const d = new Date(now);
      d.setDate(d.getDate() - dayOffset);
      d.setHours(0, 0, 0, 0);
      if (d.getDay() === 0 || d.getDay() === 6) continue;

      const checkIn = new Date(d);
      checkIn.setHours(9, 5, 0, 0);
      const checkOut = new Date(d);
      checkOut.setHours(18, 5, 0, 0);

      await Attendance.create({
        organizationId: acmeOrg._id,
        employeeId: employeeUser.employee._id,
        date: d,
        checkIn,
        checkOut,
        shiftId: generalShift._id,
        totalWorkMinutes: 540,
        totalWorkHours: 9,
        status: "PRESENT",
      });
    }

    console.log("[Seed] Creating Leave Requests...");
    await LeaveRequest.create({
      organizationId: acmeOrg._id,
      employeeId: employeeUser.employee._id,
      leaveTypeId: ltAnnual._id,
      startDate: new Date(2026, 2, 20),
      endDate: new Date(2026, 2, 24),
      totalDays: 4,
      reason: "Family vacation and travel",
      status: "HR_APPROVED",
      managerId: teamLead.employee._id,
      managerComment: "Approved, project deliverables on track.",
      hrId: hrAdmin.employee._id,
      hrComment: "Approved as per company PTO entitlement.",
    });

    await LeaveRequest.create({
      organizationId: acmeOrg._id,
      employeeId: employeeUser.employee._id,
      leaveTypeId: ltCasual._id,
      startDate: new Date(2026, 3, 10),
      endDate: new Date(2026, 3, 10),
      totalDays: 1,
      reason: "Personal home maintenance",
      status: "PENDING",
    });

    console.log("[Seed] Creating ATS Jobs & Candidates...");
    const jobDev = await JobRequisition.create({
      organizationId: acmeOrg._id,
      departmentId: deptEng._id,
      designationId: desigSrDev._id,
      requisitionCode: "JOB-2026-ENG-01",
      title: "Senior Full Stack Cloud Engineer",
      description: "We are seeking a Senior Full Stack Engineer to scale enterprise microservices.",
      requirements: ["5+ years React & Node.js", "Docker & Kubernetes", "MongoDB & PostgreSQL"],
      skillsRequired: ["React", "TypeScript", "Node.js", "MongoDB", "AWS"],
      minSalary: 140000,
      maxSalary: 175000,
      openingsCount: 3,
      hiredCount: 1,
      status: "PUBLISHED",
      postedDate: new Date(2026, 0, 10),
      hiringManagerId: manager.employee._id,
      recruiterId: recruiter.employee._id,
    });

    const candidate1 = await Candidate.create({
      organizationId: acmeOrg._id,
      jobRequisitionId: jobDev._id,
      candidateCode: "CAND-2026-001",
      firstName: "Jordan",
      lastName: "Blake",
      email: "jordan.blake@example.com",
      phone: "+1-555-443-8899",
      skills: ["React", "TypeScript", "Node.js"],
      experienceYears: 6,
      stage: "INTERVIEW",
      rating: 4,
    });

    await Interview.create({
      organizationId: acmeOrg._id,
      candidateId: candidate1._id,
      jobRequisitionId: jobDev._id,
      roundName: "Technical Architecture",
      interviewerIds: [manager.employee._id],
      scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      durationMinutes: 60,
      meetingLink: "https://meet.google.com/xyz-demo",
      status: "SCHEDULED",
    });

    console.log("[Seed] Creating Onboarding record...");
    await Onboarding.create({
      organizationId: acmeOrg._id,
      employeeId: employeeUser.employee._id,
      buddyId: teamLead.employee._id,
      startDate: new Date(2026, 0, 15),
      targetCompletionDate: new Date(2026, 1, 15),
      status: "COMPLETED",
      completionPercentage: 100,
      checklist: [
        { id: "doc_1", title: "Signed Employment Agreement", category: "DOCUMENT", isCompleted: true },
        { id: "it_1", title: "Hardware & Security Key Provisioning", category: "IT_SETUP", isCompleted: true },
      ],
    });

    console.log("[Seed] Creating Payroll Cycles & Payslips...");
    const cycleFeb = await PayrollCycle.create({
      organizationId: acmeOrg._id,
      cycleName: "Payroll - February 2026",
      month: 2,
      year: 2026,
      startDate: new Date(2026, 1, 1),
      endDate: new Date(2026, 1, 28),
      totalEmployees: 10,
      totalGrossPay: 125000,
      totalDeductions: 18500,
      totalNetPay: 106500,
      status: "PROCESSED",
      processedAt: new Date(2026, 1, 28),
    });

    const calc = PayrollEngine.calculate({ basicSalary: 4250, conveyance: 1600, medicalAllowance: 1250 });
    await Payslip.create({
      organizationId: acmeOrg._id,
      payrollCycleId: cycleFeb._id,
      employeeId: employeeUser.employee._id,
      payslipNumber: "PAY-2026-02-EMP-010",
      month: 2,
      year: 2026,
      paymentDate: cycleFeb.endDate,
      workingDays: 30,
      presentDays: 30,
      unpaidDays: 0,
      basicSalary: calc.basicSalary,
      hra: calc.hra,
      specialAllowance: calc.specialAllowance,
      conveyance: calc.conveyance,
      medicalAllowance: calc.medicalAllowance,
      otherAllowancesTotal: calc.otherAllowancesTotal,
      grossSalary: calc.grossSalary,
      providentFund: calc.providentFund,
      incomeTax: calc.incomeTax,
      employeeStateInsurance: calc.employeeStateInsurance,
      professionalTax: calc.professionalTax,
      lossOfPayDeduction: calc.lossOfPayDeduction,
      otherDeductionsTotal: calc.otherDeductionsTotal,
      totalDeductions: calc.totalDeductions,
      bonus: 0,
      overtimePay: 0,
      netSalary: calc.netSalary,
      currency: "USD",
      earningsBreakdown: calc.breakdown.earnings,
      deductionsBreakdown: calc.breakdown.deductions,
      paymentStatus: "PAID",
    });

    console.log("[Seed] Creating Assets, Expenses, Tickets, Announcements, Policies...");
    await Asset.create({
      organizationId: acmeOrg._id,
      assetCode: "AST-NB-001",
      name: "Apple MacBook Pro 16 M3 Max",
      category: "LAPTOP",
      brand: "Apple",
      modelName: "MacBook Pro 16",
      serialNumber: "C02G879XP45",
      purchaseDate: new Date(2025, 5, 10),
      purchaseCost: 3499,
      status: "ASSIGNED",
      currentEmployeeId: employeeUser.employee._id,
    });

    await Asset.create({
      organizationId: acmeOrg._id,
      assetCode: "AST-NB-002",
      name: "Dell UltraSharp 32 4K Monitor",
      category: "MONITOR",
      brand: "Dell",
      modelName: "U3223QE",
      serialNumber: "CN-0R872P",
      purchaseDate: new Date(2025, 6, 20),
      purchaseCost: 899,
      status: "ASSIGNED",
      currentEmployeeId: employeeUser.employee._id,
    });

    await ExpenseClaim.create({
      organizationId: acmeOrg._id,
      employeeId: employeeUser.employee._id,
      claimCode: "EXP-2026-0001",
      category: "SOFTWARE",
      amount: 240,
      currency: "USD",
      expenseDate: new Date(2026, 1, 10),
      merchantName: "JetBrains All Products",
      description: "Annual developer tooling subscription",
      status: "REIMBURSED",
      managerId: teamLead.employee._id,
      financeId: financeManager.employee._id,
      reimbursedAt: new Date(2026, 1, 15),
    });

    await HelpdeskTicket.create({
      organizationId: acmeOrg._id,
      ticketCode: "TKT-2026-0001",
      creatorEmployeeId: employeeUser.employee._id,
      assignedEmployeeId: hrManager.employee._id,
      category: "HR_QUERY",
      priority: "MEDIUM",
      status: "IN_PROGRESS",
      subject: "Annual 401(k) employer matching schedule inquiry",
      description: "Could you confirm the schedule for employer retirement contributions?",
      messages: [
        {
          senderId: employeeUser.user._id,
          senderName: "Alex Morgan",
          senderRole: "EMPLOYEE",
          message: "Could you confirm the schedule for employer retirement contributions?",
          timestamp: new Date(2026, 2, 1),
        },
      ],
    });

    await Announcement.create({
      organizationId: acmeOrg._id,
      title: "Q1 2026 Company Town Hall & Strategy Update",
      content: "Join us this Thursday at 11:00 AM EST for our quarterly company update and product demos.",
      priority: "IMPORTANT",
      targetAudience: "ALL",
      publishDate: new Date(2026, 2, 1),
      authorId: orgAdmin.employee._id,
    });

    await CompanyPolicy.create({
      organizationId: acmeOrg._id,
      title: "Corporate Code of Business Conduct & Ethics",
      code: "POL-001",
      category: "CONDUCT",
      content: "All employees must maintain highest standards of integrity, data privacy, and workplace respect.",
      version: "2.1",
      effectiveDate: new Date(2026, 0, 1),
      isMandatoryAcknowledgment: true,
      acknowledgments: [{ employeeId: employeeUser.employee._id, acknowledgedAt: new Date(2026, 0, 16) }],
    });

    const perfCycle = await PerformanceCycle.create({
      organizationId: acmeOrg._id,
      title: "FY2026 Annual Performance Cycle",
      year: 2026,
      period: "ANNUAL",
      startDate: new Date(2026, 0, 1),
      endDate: new Date(2026, 11, 31),
      status: "ACTIVE",
    });

    await Goal.create({
      organizationId: acmeOrg._id,
      employeeId: employeeUser.employee._id,
      performanceCycleId: perfCycle._id,
      title: "Deliver Real-Time Notification and RBAC Subsystems",
      description: "Ensure enterprise security and high availability.",
      category: "INDIVIDUAL",
      metricType: "PERCENTAGE",
      targetValue: 100,
      currentValue: 80,
      weightage: 40,
      dueDate: new Date(2026, 5, 30),
      status: "IN_PROGRESS",
    });

    const courseSec = await TrainingCourse.create({
      organizationId: acmeOrg._id,
      title: "Cloud Security & Zero Trust Architecture",
      code: "TRN-SEC-101",
      category: "SECURITY",
      trainerName: "Dr. Marcus Vance",
      description: "Principles of zero trust and secure cloud operations.",
      durationHours: 12,
      capacity: 40,
      startDate: new Date(2026, 2, 25),
      endDate: new Date(2026, 2, 27),
      status: "UPCOMING",
    });

    await TrainingEnrollment.create({
      organizationId: acmeOrg._id,
      courseId: courseSec._id,
      employeeId: employeeUser.employee._id,
      enrolledDate: new Date(2026, 2, 1),
      status: "ENROLLED",
    });

    await Notification.create({
      organizationId: acmeOrg._id,
      recipientUserId: employeeUser.user._id,
      title: "Leave Approved",
      message: "Your leave request for March 20-24 has been approved by HR.",
      type: "SUCCESS",
      isRead: false,
    });

    await Notification.create({
      organizationId: acmeOrg._id,
      recipientUserId: employeeUser.user._id,
      title: "February 2026 Payslip Ready",
      message: "Your payslip for February 2026 has been generated.",
      type: "INFO",
      isRead: true,
      readAt: new Date(2026, 2, 1),
    });

    await AuditLog.create({
      organizationId: acmeOrg._id,
      userId: superAdminUser._id,
      userEmail: superAdminUser.email,
      userRole: "SUPER_ADMIN",
      module: "organizations",
      action: "create",
      entity: "Organization",
      entityId: acmeOrg._id.toString(),
      timestamp: new Date(2026, 0, 1),
      ipAddress: "127.0.0.1",
      newValues: { name: acmeOrg.name, code: acmeOrg.code },
    });

    console.log("==================================================================");
    console.log("✅ Seed completed successfully!");
    console.log("==================================================================");
    console.log("🔑 Demo Accounts (Password: Password123!)");
    console.log("Super Admin:       superadmin@enterprisehrms.internal");
    console.log("Org Admin:         orgadmin@acmeglobal.com");
    console.log("HR Admin:          hradmin@acmeglobal.com");
    console.log("HR Manager:        hrmanager@acmeglobal.com");
    console.log("Dept Manager:      manager@acmeglobal.com");
    console.log("Team Lead:         teamlead@acmeglobal.com");
    console.log("Recruiter:         recruiter@acmeglobal.com");
    console.log("Payroll Admin:     payroll@acmeglobal.com");
    console.log("Finance Manager:   finance@acmeglobal.com");
    console.log("Employee:          employee@acmeglobal.com");
    console.log("Candidate:         candidate@example.com");
    console.log("Auditor:           auditor@acmeglobal.com");
    console.log("==================================================================");

    await disconnectDatabase();
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();
