import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export interface AuthUser extends JwtPayload {
  id: number;
  username: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }

  // 1️⃣ Önce cookie'den token al
  let token = req.cookies?.token;

  // 2️⃣ Eğer cookie yoksa Authorization header'dan al
  if (!token && req.headers.authorization) {
    const header = req.headers.authorization;

    if (!header.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Invalid authorization format" });
    }

    token = header.split(" ")[1];
  }

  // 3️⃣ Hiç token yoksa → erişim yok
  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, secret) as AuthUser;
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
};
