import { Request, Response, NextFunction } from "express";
import { UserRole, ModuleName, PermissionAction, RolePermissionsMap } from "../config/index.js";
import { ApiError } from "./errorHandler.js";

export function authorizeRoles(...allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden(`Access denied. Requires one of roles: ${allowedRoles.join(", ")}`));
    }

    next();
  };
}

export function authorizePermission(module: ModuleName, action: PermissionAction) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(ApiError.unauthorized());
    }

    if (req.user.role === UserRole.SUPER_ADMIN) {
      return next(); // Super admin bypass
    }

    const rolePerms = RolePermissionsMap[req.user.role];
    const moduleActions = rolePerms?.[module];

    if (!moduleActions || !moduleActions.includes(action)) {
      return next(
        ApiError.forbidden(
          `Insufficient permissions: Role '${req.user.role}' cannot perform '${action}' on '${module}'`
        )
      );
    }

    next();
  };
}
