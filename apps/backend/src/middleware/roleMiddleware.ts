import { Request, Response, NextFunction } from "express";
import { Role } from "@prisma/client"; // Prisma enum import
import { AuthUser } from "./authMiddleware";

/**
 * allowedRoles → ["ADMIN", "CLIENT"] gibi roller
 */
export const requireRole = (...allowedRoles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as AuthUser | undefined;

    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!allowedRoles.includes(user.role as Role)) {
      return res.status(403).json({
        error: "Access denied: insufficient permissions",
        requiredRoles: allowedRoles,
        yourRole: user.role,
      });
    }

    next();
  };
};
