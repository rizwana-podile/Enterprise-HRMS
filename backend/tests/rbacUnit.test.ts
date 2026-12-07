import { describe, it, expect } from "vitest";
import { authorizeRoles, authorizePermission } from "../src/middleware/rbac.js";
import { UserRole, ModuleName, PermissionAction } from "../src/config/index.js";

describe("RBAC authorizeRoles and authorizePermission middleware", () => {
  it("rejects unauthenticated requests with 401 ApiError", () => {
    let err: any = null;
    authorizeRoles(UserRole.HR_ADMIN)({} as any, {} as any, (e) => { err = e; });
    expect(err.statusCode).toBe(401);
  });

  it("allows SUPER_ADMIN bypass and enforces module/action permissions", () => {
    let adminErr: any = "unset";
    authorizePermission(ModuleName.PAYROLL, PermissionAction.APPROVE)(
      { user: { role: UserRole.SUPER_ADMIN } } as any,
      {} as any,
      (e) => { adminErr = e; }
    );
    expect(adminErr).toBeUndefined();

    let empErr: any = null;
    authorizePermission(ModuleName.PAYROLL, PermissionAction.APPROVE)(
      { user: { role: UserRole.EMPLOYEE } } as any,
      {} as any,
      (e) => { empErr = e; }
    );
    expect(empErr).toBeTruthy();
    expect(empErr.statusCode).toBe(403);
  });
});
