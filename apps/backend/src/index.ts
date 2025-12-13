import express, { Request } from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import fs from "fs";

// Multer Request type extension
interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

// dotenv.config() EN ÜSTTE olmalı!
dotenv.config();

const prisma = new PrismaClient();

const app = express();

// 1) CORS en üstte VE TEK KERE olmalı
const allowedOrigins = [
  "http://localhost:5173", // Development
  process.env.FRONTEND_URL, // Production frontend URL
].filter(Boolean) as string[]; // undefined değerleri filtrele

app.use(
  cors({
    origin: (origin, callback) => {
      // Origin yoksa (mobile app, Postman, vb.) veya allowedOrigins'te varsa izin ver
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS policy: Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.use(cookieParser());

// Statik dosya servisi - yüklenen fotoğraflara erişim için
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Multer yapılandırması
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads");
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `photo-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Sadece resim dosyaları yüklenebilir"));
    }
  },
});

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

// Dashboard statistics endpoint
app.get("/api/admin/dashboard", authMiddleware, requireRole("ADMIN"), async (req, res) => {
  try {
    // Get today's date range
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get total users count
    const totalUsers = await prisma.user.count();

    // Get total photos count
    const totalPhotos = await prisma.photo.count();
    
    // Get sold photos count
    const soldPhotosCount = await prisma.photo.count({
      where: { isSold: true }
    });

    // Get printed photos count
    const printedPhotosCount = await prisma.printedPhoto.count();

    // Get sold printed photos count
    const soldPrintedPhotosCount = await prisma.printedPhoto.count({
      where: { isSold: true }
    });

    // Get total tables count
    const totalTables = await prisma.table.count();

    // Get today's cash registers
    const todayCashRegisters = await prisma.cashRegister.findMany({
      where: {
        registerDate: {
          gte: today,
          lt: tomorrow,
        },
      },
      include: {
        soldPhotos: true,
      },
    });

    // Calculate today's sales
    const todaySales = todayCashRegisters.reduce((sum, cr) => sum + Number(cr.price), 0);
    const todayCashSales = todayCashRegisters
      .filter(cr => cr.paymentType === 'Cash')
      .reduce((sum, cr) => sum + Number(cr.price), 0);
    const todayCreditSales = todayCashRegisters
      .filter(cr => cr.paymentType === 'Credit')
      .reduce((sum, cr) => sum + Number(cr.price), 0);
    const todaySoldPhotosCount = todayCashRegisters.reduce(
      (sum, cr) => sum + (cr.soldPhotos?.length || 0), 
      0
    );

    // Get all-time total sales
    const allCashRegisters = await prisma.cashRegister.findMany({
      include: {
        soldPhotos: true,
      },
    });
    const totalSales = allCashRegisters.reduce((sum, cr) => sum + Number(cr.price), 0);

    // Get recent cash registers (last 10)
    const recentCashRegisters = await prisma.cashRegister.findMany({
      take: 10,
      orderBy: { registerDate: 'desc' },
      include: {
        soldByUser: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
        table: {
          select: {
            id: true,
            code: true,
          },
        },
        soldPhotos: {
          take: 3,
          select: {
            id: true,
            fileName: true,
            filePath: true,
          },
        },
      },
    });

    // Get recent photos (last 10)
    const recentPhotos = await prisma.photo.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        table: {
          select: {
            id: true,
            code: true,
          },
        },
      },
    });

    // Get recent printed photos (last 10)
    const recentPrintedPhotos = await prisma.printedPhoto.findMany({
      take: 10,
      orderBy: { printedAt: 'desc' },
      include: {
        photo: {
          select: {
            id: true,
            fileName: true,
            filePath: true,
          },
        },
        table: {
          select: {
            id: true,
            code: true,
          },
        },
        printer: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
    });

    res.json({
      statistics: {
        totalUsers,
        totalPhotos,
        soldPhotosCount,
        printedPhotosCount,
        soldPrintedPhotosCount,
        totalTables,
        totalSales: Number(totalSales),
        todaySales: Number(todaySales),
        todayCashSales: Number(todayCashSales),
        todayCreditSales: Number(todayCreditSales),
        todaySoldPhotosCount,
      },
      recent: {
        cashRegisters: recentCashRegisters,
        photos: recentPhotos,
        printedPhotos: recentPrintedPhotos,
      },
    });
  } catch (err: any) {
    console.error("Dashboard error:", err);
    res.status(500).json({ error: err.message || "Something went wrong" });
  }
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

app.get("/api/photos", authMiddleware, async (req, res) => {
  try {
    const photos = await prisma.photo.findMany({
      include: {
        table: true,
        printedPhotos: true,
        cashRegisters: {
          include: {
            soldByUser: {
              select: {
                id: true,
                name: true,
                username: true,
              },
            },
            table: {
              select: {
                id: true,
                code: true,
              },
            },
          },
        },
      }
    });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/api/photos/:id", authMiddleware, async (req, res) => {
  try {
    const photoId = Number(req.params.id);
    if (isNaN(photoId)) return res.status(400).json({ error: "Invalid photo id" });

    const photo = await prisma.photo.findUnique({
      where: { id: photoId },
      include: {
        table: true,
        printedPhotos: true,
        cashRegisters: {
          include: {
            soldByUser: {
              select: {
                id: true,
                name: true,
                username: true,
              },
            },
            table: {
              select: {
                id: true,
                code: true,
              },
            },
          },
        },
      }
    });
    if (!photo) return res.status(404).json({ error: "Photo not found" });
    res.json(photo);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Photo upload endpoint - FormData ile dosya yükleme
app.post(
  "/api/photos/upload",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot upload photos" });
    }
    next();
  },
  upload.single("photo"),
  async (req: MulterRequest, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "Fotoğraf dosyası gerekli" });
      }

      const { tableId } = req.body;
      if (!tableId) {
        // Yüklenen dosyayı sil
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ error: "Masa ID gerekli" });
      }

      const tableIdNum = Number(tableId);
      if (isNaN(tableIdNum)) {
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ error: "Geçersiz masa ID" });
      }

      // Dosya yolunu URL formatına çevir
      const filePath = `/uploads/${req.file.filename}`;

      const photo = await prisma.photo.create({
        data: {
          tableId: tableIdNum,
          fileName: req.file.originalname,
          filePath: filePath,
          fileSize: req.file.size,
          mimeType: req.file.mimetype,
        },
        include: {
          table: true,
        },
      });

      res.status(201).json(photo);
    } catch (err: any) {
      // Hata durumunda yüklenen dosyayı temizle
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// Only allow non-CLIENT roles to upload/create photos
app.post(
  "/api/photos",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot upload photos" });
    }
    next();
  },
  async (req, res) => {
    try {
      const { tableId, fileName, filePath } = req.body;
      if (!tableId || !fileName || !filePath) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Dosya ile ilgili metadata'yı otomatik olarak okutmak için 'probe-image-size' gibi bir paket kullanabilirsiniz.
      // Aşağıda basit bir örnek şekilde local veya remote dosya için metadata çekilmiyor; 
      // ancak, mimetype/boyut/en/boyut alanları otomatik doldurulmak isteniyorsa gerekecek.

      // Sadece formdan tableId, fileName, filePath geliyor; geri kalan otomatik dolduruluyor (null olarak da olabilir).
      const photo = await prisma.photo.create({
        data: {
          tableId,
          fileName,
          filePath,
          // Burada dilerseniz aşağıdaki alanlar için bir otomatik okuma ekleyebilirsiniz.
          // Aksi halde null olacak:
          fileSize: undefined,
          mimeType: undefined,
          width: undefined,
          height: undefined,
        },
      });
      res.status(201).json(photo);
    } catch (err) {
      res.status(500).json({ error: "Something went wrong" });
    }
  }
);

// Update photo (any role except CLIENT)
app.put(
  "/api/photos/:id",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot update photos" });
    }
    next();
  },
  async (req, res) => {
    try {
      const photoId = Number(req.params.id);
      if (isNaN(photoId)) return res.status(400).json({ error: "Invalid photo id" });
      const { tableId, fileName, filePath } = req.body;
      // Burada da güncellemede sadece zorunlu alanlar güncelleniyor;
      // İsteğe bağlı diğer alanlar istenirse aynı şekilde otomatik alınabilir
      const updated = await prisma.photo.update({
        where: { id: photoId },
        data: { tableId, fileName, filePath },
      });
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: "Something went wrong" });
    }
  }
);

// Delete photo (any role except CLIENT)
app.delete(
  "/api/photos/:id",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot delete photos" });
    }
    next();
  },
  async (req, res) => {
    try {
      const photoId = Number(req.params.id);
      if (isNaN(photoId)) return res.status(400).json({ error: "Invalid photo id" });
      await prisma.photo.delete({
        where: { id: photoId },
      });
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: "Something went wrong" });
    }
  }
);

// Get all printed photos
app.get("/api/printed-photos", authMiddleware, async (req, res) => {
  try {
    const printedPhotos = await prisma.printedPhoto.findMany({
      include: {
        photo: {
          select: {
            id: true,
            fileName: true,
            filePath: true,
            createdAt: true,
          },
        },
        table: true,
        printer: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
      orderBy: {
        printedAt: 'desc',
      },
    });
    res.json(printedPhotos);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Print photo - Creates a PrintedPhoto record
app.post(
  "/api/photos/:id/print",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot print photos" });
    }
    next();
  },
  async (req, res) => {
    try {
      const photoId = Number(req.params.id);
      if (isNaN(photoId)) return res.status(400).json({ error: "Invalid photo id" });

      // Check if photo exists
      const photo = await prisma.photo.findUnique({
        where: { id: photoId },
        include: { table: true },
      });

      if (!photo) {
        return res.status(404).json({ error: "Photo not found" });
      }

      const { quantity = 1, notes } = req.body;

      // Create PrintedPhoto record
      const printedPhoto = await prisma.printedPhoto.create({
        data: {
          photoId: photoId,
          tableId: photo.tableId,
          printedBy: req.user?.id || null,
          quantity: Number(quantity) || 1,
          notes: notes || null,
        },
        include: {
          photo: {
            select: {
              id: true,
              fileName: true,
              filePath: true,
              createdAt: true,
            },
          },
          table: true,
          printer: {
            select: {
              id: true,
              name: true,
              username: true,
            },
          },
        },
      });

      res.status(201).json(printedPhoto);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// ==================== PHOTO SALE ENDPOINTS ====================

// Sell a photo (create CashRegister and mark photo as sold)
app.post(
  "/api/photos/:id/sell",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot sell photos" });
    }
    next();
  },
  async (req, res) => {
    try {
      const photoId = Number(req.params.id);
      if (isNaN(photoId)) return res.status(400).json({ error: "Invalid photo id" });

      const { price, paymentType = "Cash", notes } = req.body;

      if (!price || isNaN(Number(price))) {
        return res.status(400).json({ error: "Valid price is required" });
      }

      // Check if photo exists
      const photo = await prisma.photo.findUnique({
        where: { id: photoId },
        include: { table: true },
      });

      if (!photo) {
        return res.status(404).json({ error: "Photo not found" });
      }

      if (photo.isSold) {
        return res.status(400).json({ error: "Photo is already sold" });
      }

      // Check if day is closed
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const dayClosed = await prisma.cashRegister.findFirst({
        where: {
          registerDate: {
            gte: today,
            lt: tomorrow,
          },
          isDayClosed: true,
        },
      });

      if (dayClosed) {
        return res.status(400).json({ error: "Day is closed. Cannot make sales for today." });
      }

      // Create CashRegister and mark photo as sold
      const cashRegister = await prisma.cashRegister.create({
        data: {
          registerDate: new Date(),
          soldBy: req.user!.id,
          tableId: photo.tableId,
          price: Number(price),
          paymentType: paymentType === "Credit" ? "Credit" : "Cash",
          notes: notes || null,
          isDayClosed: false,
          soldPhotos: {
            connect: { id: photoId },
          },
        },
        include: {
          soldByUser: {
            select: {
              id: true,
              name: true,
              username: true,
            },
          },
          table: {
            select: {
              id: true,
              code: true,
            },
          },
          soldPhotos: {
            include: {
              table: {
                select: {
                  id: true,
                  code: true,
                },
              },
            },
          },
        },
      });

      // Mark photo as sold
      await prisma.photo.update({
        where: { id: photoId },
        data: {
          isSold: true,
        },
      });

      res.status(201).json(cashRegister);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// Sell a printed photo (create CashRegister and mark printed photo as sold)
// Note: PrintedPhoto doesn't have direct relation to CashRegister in new schema
// We'll need to handle this differently - maybe add a relation or use a junction table
// For now, we'll mark it as sold but not link it to CashRegister
app.post(
  "/api/printed-photos/:id/sell",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot sell photos" });
    }
    next();
  },
  async (req, res) => {
    try {
      const printedPhotoId = Number(req.params.id);
      if (isNaN(printedPhotoId)) return res.status(400).json({ error: "Invalid printed photo id" });

      const { price, paymentType = "Cash", notes } = req.body;

      if (!price || isNaN(Number(price))) {
        return res.status(400).json({ error: "Valid price is required" });
      }

      // Check if printed photo exists
      const printedPhoto = await prisma.printedPhoto.findUnique({
        where: { id: printedPhotoId },
        include: { photo: true, table: true },
      });

      if (!printedPhoto) {
        return res.status(404).json({ error: "Printed photo not found" });
      }

      if (printedPhoto.isSold) {
        return res.status(400).json({ error: "Printed photo is already sold" });
      }

      // Check if day is closed
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const dayClosed = await prisma.cashRegister.findFirst({
        where: {
          registerDate: {
            gte: today,
            lt: tomorrow,
          },
          isDayClosed: true,
        },
      });

      if (dayClosed) {
        return res.status(400).json({ error: "Day is closed. Cannot make sales for today." });
      }

      // Mark printed photo as sold
      await prisma.printedPhoto.update({
        where: { id: printedPhotoId },
        data: {
          isSold: true,
        },
      });

      // Note: In the new schema, PrintedPhoto doesn't have direct relation to CashRegister
      // We'll create a CashRegister for the sale but can't link PrintedPhoto directly
      // This might need schema adjustment if PrintedPhoto sales need to be tracked
      res.status(200).json({ 
        message: "Printed photo marked as sold",
        printedPhotoId,
        note: "CashRegister creation for PrintedPhoto sales may need schema adjustment"
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// ==================== CASH REGISTER ENDPOINTS ====================

// Get all cash registers (with optional date filter)
app.get("/api/cash-registers", authMiddleware, async (req, res) => {
  try {
    const { date } = req.query;
    
    let whereClause: any = {};
    
    // Eğer date parametresi varsa, o tarihe göre filtrele
    if (date) {
      const filterDate = new Date(date as string);
      const startOfDay = new Date(filterDate);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(filterDate);
      endOfDay.setHours(23, 59, 59, 999);
      
      whereClause.registerDate = {
        gte: startOfDay,
        lte: endOfDay,
      };
    }
    
    const cashRegisters = await prisma.cashRegister.findMany({
      where: whereClause,
      include: {
        soldByUser: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
        table: {
          select: {
            id: true,
            code: true,
            description: true,
          },
        },
        soldPhotos: {
          include: {
            table: {
              select: {
                id: true,
                code: true,
              },
            },
          },
        },
      },
      orderBy: {
        registerDate: 'desc',
      },
    });
    
    res.json(cashRegisters);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Get single cash register
app.get("/api/cash-registers/:id", authMiddleware, async (req, res) => {
  try {
    const registerId = Number(req.params.id);
    if (isNaN(registerId)) return res.status(400).json({ error: "Invalid cash register id" });

    const cashRegister = await prisma.cashRegister.findUnique({
      where: { id: registerId },
      include: {
        soldByUser: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
        table: {
          select: {
            id: true,
            code: true,
            description: true,
          },
        },
        soldPhotos: {
          include: {
            table: {
              select: {
                id: true,
                code: true,
              },
            },
          },
        },
      },
    });
    
    if (!cashRegister) return res.status(404).json({ error: "Cash register not found" });
    res.json(cashRegister);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Create cash register (any role except CLIENT)
// Note: In new structure, CashRegister is created when selling a photo
// This endpoint might be used for manual entries or other purposes
app.post(
  "/api/cash-registers",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot create cash registers" });
    }
    next();
  },
  async (req, res) => {
    try {
      const { registerDate, tableId, price, paymentType = "Cash", notes, photoIds } = req.body;
      
      if (!tableId || !price) {
        return res.status(400).json({ error: "tableId and price are required" });
      }

      // Check if day is closed
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const dayClosed = await prisma.cashRegister.findFirst({
        where: {
          registerDate: {
            gte: today,
            lt: tomorrow,
          },
          isDayClosed: true,
        },
      });

      if (dayClosed) {
        return res.status(400).json({ error: "Day is closed. Cannot create cash register for today." });
      }
      
      const date = registerDate ? new Date(registerDate) : new Date();
      
      const cashRegister = await prisma.cashRegister.create({
        data: {
          registerDate: date,
          soldBy: req.user!.id,
          tableId: Number(tableId),
          price: Number(price),
          paymentType: paymentType === "Credit" ? "Credit" : "Cash",
          notes: notes || null,
          isDayClosed: false,
          soldPhotos: photoIds && Array.isArray(photoIds) && photoIds.length > 0
            ? {
                connect: photoIds.map((id: number) => ({ id: Number(id) })),
              }
            : undefined,
        },
        include: {
          soldByUser: {
            select: {
              id: true,
              name: true,
              username: true,
            },
          },
          table: {
            select: {
              id: true,
              code: true,
              description: true,
            },
          },
          soldPhotos: {
            include: {
              table: {
                select: {
                  id: true,
                  code: true,
                },
              },
            },
          },
        },
      });

      // Mark photos as sold if provided
      if (photoIds && Array.isArray(photoIds) && photoIds.length > 0) {
        await prisma.photo.updateMany({
          where: {
            id: { in: photoIds.map((id: number) => Number(id)) },
          },
          data: {
            isSold: true,
          },
        });
      }

      res.status(201).json(cashRegister);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// Update cash register (any role except CLIENT)
app.put(
  "/api/cash-registers/:id",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot update cash registers" });
    }
    next();
  },
  async (req, res) => {
    try {
      const registerId = Number(req.params.id);
      if (isNaN(registerId)) return res.status(400).json({ error: "Invalid cash register id" });

      const { registerDate, tableId, price, paymentType, notes } = req.body;

      const updateData: any = {};
      if (registerDate) updateData.registerDate = new Date(registerDate);
      if (tableId !== undefined) updateData.tableId = Number(tableId);
      if (price !== undefined) updateData.price = Number(price);
      if (paymentType !== undefined) updateData.paymentType = paymentType === "Credit" ? "Credit" : "Cash";
      if (notes !== undefined) updateData.notes = notes;

      const updated = await prisma.cashRegister.update({
        where: { id: registerId },
        data: updateData,
        include: {
          soldByUser: {
            select: {
              id: true,
              name: true,
              username: true,
            },
          },
          table: {
            select: {
              id: true,
              code: true,
              description: true,
            },
          },
          soldPhotos: {
            include: {
              table: {
                select: {
                  id: true,
                  code: true,
                },
              },
            },
          },
        },
      });

      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// Close day (mark all cash registers for today as day closed)
app.post(
  "/api/cash-registers/day-close",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot close days" });
    }
    next();
  },
  async (req, res) => {
    try {
      const { date } = req.body;
      
      const targetDate = date ? new Date(date) : new Date();
      const startOfDay = new Date(targetDate);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(targetDate);
      endOfDay.setHours(23, 59, 59, 999);

      // Check if day is already closed
      const dayClosed = await prisma.cashRegister.findFirst({
        where: {
          registerDate: {
            gte: startOfDay,
            lte: endOfDay,
          },
          isDayClosed: true,
        },
      });

      if (dayClosed) {
        return res.status(400).json({ error: "Day is already closed" });
      }

      // Mark all cash registers for this day as closed
      const result = await prisma.cashRegister.updateMany({
        where: {
          registerDate: {
            gte: startOfDay,
            lte: endOfDay,
          },
        },
        data: {
          isDayClosed: true,
        },
      });

      res.json({ 
        message: "Day closed successfully",
        date: targetDate.toISOString().split('T')[0],
        affectedRecords: result.count 
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

// Delete cash register (any role except CLIENT)
app.delete(
  "/api/cash-registers/:id",
  authMiddleware,
  (req, res, next) => {
    if (req.user?.role === "CLIENT") {
      return res.status(403).json({ error: "Clients cannot delete cash registers" });
    }
    next();
  },
  async (req, res) => {
    try {
      const registerId = Number(req.params.id);
      if (isNaN(registerId)) return res.status(400).json({ error: "Invalid cash register id" });

      await prisma.cashRegister.delete({
        where: { id: registerId },
      });

      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  }
);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Backend running on", PORT));
