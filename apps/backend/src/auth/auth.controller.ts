import { Request, Response } from "express";
import { AuthService } from "./auth.service";

const authService = new AuthService();

export const register = async (req: Request, res: Response) => {
  try {
    const result = await authService.register(req.body);
    return res.status(201).json(result);
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    // Request body kontrolü
    console.log("Login request body:", JSON.stringify(req.body));
    
    // Validation - boş body kontrolü
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "Request body is required" });
    }
    
    const result = await authService.login(req.body);
    const { token, user } = result;

    // Cookie ayarları - localhost için optimize edildi
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // Production'da true olmalı
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 gün
      path: "/",
    });
    
    // Token'ı hem cookie'ye kaydediyoruz hem de response'da döndürüyoruz
    // (Authorization header için)
    return res.json({ user, token });
  } catch (err: any) {
    console.error("Login error details:", {
      message: err.message,
      stack: err.stack,
      name: err.name,
    });
    return res.status(400).json({ 
      error: err.message || "Login failed",
      details: process.env.NODE_ENV === "development" ? err.stack : undefined
    });
  }
};
