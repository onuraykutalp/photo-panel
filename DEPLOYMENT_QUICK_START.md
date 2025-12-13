# 🚀 Vercel Deployment - Hızlı Başlangıç

## ⚡ Hızlı Adımlar

### 1️⃣ Backend Deployment (Railway - Önerilen)

1. https://railway.app → Sign up with GitHub
2. **New Project** → **Deploy from GitHub repo**
3. Backend klasörünü seçin: `apps/backend`
4. **Environment Variables** ekleyin:
   ```
   DATABASE_URL=mysql://user:pass@host:port/db
   JWT_SECRET=your-secret-key-here
   PORT=4000
   ```
5. Railway otomatik URL verecek: `https://your-backend.railway.app`
6. **Settings** → **Deploy** → Root Directory: `apps/backend`
7. **Build Command**: `cd ../.. && pnpm install && pnpm --filter backend build`
8. **Start Command**: `pnpm start`

### 2️⃣ Frontend Deployment (Vercel)

1. https://vercel.com → Sign up with GitHub
2. **Add New Project** → Repository seçin
3. **Framework Preset**: Vite
4. **Root Directory**: `apps/web-admin`
5. **Build Command**: `cd ../.. && pnpm install && pnpm --filter web-admin build`
6. **Output Directory**: `apps/web-admin/dist`
7. **Environment Variables**:
   ```
   VITE_API_URL=https://your-backend.railway.app
   ```
8. **Deploy** butonuna tıklayın ✅

### 3️⃣ Backend CORS Güncelleme

`apps/backend/src/index.ts` dosyasında `FRONTEND_URL` environment variable'ını ekleyin:

```typescript
// Railway'de environment variable olarak ekleyin:
FRONTEND_URL=https://your-frontend.vercel.app
```

### 4️⃣ Veritabanı Migration

Railway terminal'inden:

```bash
cd apps/backend
npx prisma migrate deploy
npx prisma generate
```

## ✅ Tamamlandı!

Artık projeniz canlıda:
- Frontend: `https://your-project.vercel.app`
- Backend: `https://your-backend.railway.app`

---

📖 Detaylı rehber için: [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)

