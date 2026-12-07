import { appendSeed } from "./seed_builder.mjs";

appendSeed(`
    console.log("[Seed] Creating Assets, Expenses, Tickets, Announcements, Policies...");
    await Asset.create({
      organizationId: acmeOrg._id,
      assetCode: "AST-NB-001",
      name: "Apple MacBook Pro 16 M3 Max",
      category: "LAPTOP",
      brand: "Apple",
      model: "MacBook Pro 16",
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
      model: "U3223QE",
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
`);
console.log("Part 4 written. Full seed.ts assembled!");
