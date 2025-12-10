import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export class AuthService {
  async register(data: any) {
    const { name, username, password, role } = data;

    if (!Object.values(Role).includes(role)) {
      throw new Error("Invalid role value");
    }

    const exists = await prisma.user.findUnique({
      where: { username },
    });

    if (exists) {
      throw new Error("Username already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        username,
        passwordHash,
        role,
      },
    });

    return {
      message: "User created",
      user: {
        id: newUser.id,
        name: newUser.name,
        username: newUser.username,
        role: newUser.role,
      },
    };
  }

  async login(data: any) {
    const { username, password } = data;

    // Validation
    if (!username || !password) {
      throw new Error("Username and password are required");
    }

    if (typeof username !== "string" || typeof password !== "string") {
      throw new Error("Username and password must be strings");
    }

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw new Error("Incorrect password");
    }

    // JWT_SECRET kontrolü
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      jwtSecret,
      { expiresIn: "7d" }
    );

    return {
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        role: user.role,
      },
    };
  }
}
