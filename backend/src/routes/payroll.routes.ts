import { Router } from "express";
import { PayrollController } from "../controllers/PayrollController.js";
import { authenticate } from "../middleware/auth.js";
import { authorizeRoles } from "../middleware/rbac.js";
import { UserRole, ModuleName } from "../config/index.js";
import { auditLogMiddleware } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);

// Salary structures
router.get("/structures", PayrollController.getStructures);
router.post("/structures", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN), PayrollController.createStructure);
router.post("/assign-salary", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN, UserRole.HR_ADMIN), PayrollController.assignSalary);
router.get("/salary/:employeeId", PayrollController.getEmployeeSalary);

// Payroll cycles
router.get("/cycles", PayrollController.getCycles);
router.post("/cycles", authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN), PayrollController.createCycle);
router.post(
  "/cycles/run-batch",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN, UserRole.FINANCE_MANAGER, UserRole.HR_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "run_batch", "PayrollCycle"),
  PayrollController.runBatch
);
router.post(
  "/cycles/:id/calculate",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "calculate", "PayrollCycle"),
  PayrollController.calculateCycle
);
router.post(
  "/cycles/:id/approve",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.FINANCE_MANAGER, UserRole.PAYROLL_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "approve", "PayrollCycle"),
  PayrollController.approveCycle
);
router.post(
  "/cycles/:id/process",
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ORG_ADMIN, UserRole.PAYROLL_ADMIN),
  auditLogMiddleware(ModuleName.PAYROLL, "process", "PayrollCycle"),
  PayrollController.processCycle
);

// Payslips
router.get("/payslips", PayrollController.getAllPayslips);
router.get("/cycles/:cycleId/payslips", PayrollController.getPayslips);
router.get("/payslips/my", PayrollController.getEmployeePayslips);
router.get("/payslips/employee/:employeeId", PayrollController.getEmployeePayslips);

export default router;
