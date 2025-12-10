import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { login, register } from "./auth.controller";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

// Login route - cookie set eden controller fonksiyonunu kullan
router.post("/login", login);
router.post("/register", register);

// Logout route - cookie'yi sil
router.post("/logout", (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 0, // Cookie'yi hemen sil
    path: "/",
  });
  return res.json({ message: "Logged out successfully" });
});

// Me route - cookie'den token okuyup user bilgisini döndür
router.get("/me", authMiddleware, async (req, res) => {
  const jwtUser = (req as any).user; // authMiddleware user set ediyor (JWT'den)
  if (!jwtUser || !jwtUser.id) {
    return res.status(404).json({ error: "User not found" });
  }

  try {
    // Prisma'dan tam user bilgisini çek (name dahil)
    const user = await prisma.user.findUnique({
      where: { id: jwtUser.id },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json(user);
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
