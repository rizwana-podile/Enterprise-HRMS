import { appendSeed } from "./seed_builder.mjs";

appendSeed(`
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
`);
console.log("Part 2 written.");
