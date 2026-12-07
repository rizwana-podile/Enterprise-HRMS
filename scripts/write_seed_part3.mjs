import { appendSeed } from "./seed_builder.mjs";

appendSeed(`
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
`);
console.log("Part 3 written.");
