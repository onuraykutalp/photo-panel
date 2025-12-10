import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcrypt";

// dotenv.config() EN ÜSTTE olmalı!
dotenv.config();

const prisma = new PrismaClient();

const app = express();

// 1) CORS en üstte VE TEK KERE olmalı
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use(cookieParser());

// ROUTES
import authRoutes from "./auth/auth.routes";
app.use("/api/auth", authRoutes);

import { authMiddleware } from "./middleware/authMiddleware";
import { requireRole } from "./middleware/roleMiddleware";

// Test route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Protected routes
app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

app.get("/api/admin/dashboard", authMiddleware, requireRole("ADMIN"), (req, res) => {
  res.json({ user: req.user });
});



// Get all users (list)
app.get("/api/users", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Get a single user by ID
app.get("/api/users/:id", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  const userId = Number(req.params.id);
  if (isNaN(userId)) return res.status(400).json({error: "Invalid user id"});

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
      },
    });
    if (!user) return res.status(404).json({error: "User not found"});
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Create a new user
app.post("/api/users", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  const { name, username, password, role } = req.body;

  if (!name || !username || !password || !role)
    return res.status(400).json({ error: "Missing required fields" });

  if (!Object.values(Role).includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  try {
    const exists = await prisma.user.findUnique({ where: { username } });
    if (exists)
      return res.status(409).json({ error: "Username already taken" });

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        username,
        passwordHash,
        role,
      },
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
      },
    });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Update a user
app.put("/api/users/:id", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  const userId = Number(req.params.id);
  const { name, username, password, role } = req.body;

  if (isNaN(userId)) return res.status(400).json({ error: "Invalid user id" });

  const updateData: any = {};
  if (name) updateData.name = name;
  if (username) updateData.username = username;
  if (role) {
    if (!Object.values(Role).includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }
    updateData.role = role;
  }
  if (password) {
    updateData.passwordHash = await bcrypt.hash(password, 10);
  }

  try {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        username: true,
        role: true,
        createdAt: true,
      },
    });
    res.json(updated);
  } catch (err: any) {
    if (err.code === "P2002") {
      // Prisma unique constraint failed
      return res.status(409).json({ error: "Username already taken" });
    }
    if (err.code === "P2025") {
      // Record not found
      return res.status(404).json({ error: "User not found" });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Delete a user
app.delete("/api/users/:id", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  const userId = Number(req.params.id);
  if (isNaN(userId)) return res.status(400).json({ error: "Invalid user id" });

  try {
    await prisma.user.delete({ where: { id: userId } });
    res.json({ success: true });
  } catch (err: any) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/api/tables", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  try {
    const tables = await prisma.table.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(tables);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" }); 
  }
}
);

app.post("/api/tables", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  const { code, description } = req.body;
  if (!code) return res.status(400).json({ error: "Code is required" });

  try {
    const table = await prisma.table.create({
      data: { code, description },
    });
    res.status(201).json(table);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.put("/api/tables/:id", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  try {
    const tableId = Number(req.params.id);
    const { code, description } = req.body;
    if (isNaN(tableId)) return res.status(400).json({ error: "Invalid table id" });
    const updated = await prisma.table.update({
      where: { id: tableId },
      data: { code, description },
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });

  }
});

app.delete("/api/tables/:id", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  try {
    const tableId = Number(req.params.id); 
    if (isNaN(tableId)) return res.status(400).json({ error: "Invalid table id" });
    await prisma.table.delete({ where: { id: tableId } });
    res.json({ success: true });
  }
  catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Backend running on", PORT));
