# Vercel Deployment Rehberi 🚀

Bu rehber, Photo Panel projesini Vercel'de deploy etmek için adım adım talimatları içerir.

## 📋 Ön Gereksinimler

- GitHub hesabı
- Vercel hesabı (ücretsiz oluşturabilirsiniz: https://vercel.com)
- Backend için bir hosting servisi (Railway, Render, vb.)

## 🎯 Deployment Stratejisi

Bu proje iki parçadan oluşuyor:
1. **Frontend** (React + Vite) → Vercel'e deploy edilecek
2. **Backend** (Express.js) → Ayrı bir servise deploy edilecek (Railway/Render önerilir)

---

## Adım 1: Projeyi GitHub'a Yükleyin

1. GitHub'da yeni bir repository oluşturun
2. Projeyi GitHub'a push edin:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/kullaniciadi/photo-panel.git
git push -u origin main
```

---

## Adım 2: Backend'i Deploy Edin (Railway önerilir)

Backend'i Vercel Serverless Functions'a çevirmek yerine, Railway gibi bir servis kullanmak daha kolaydır.

### Railway ile Backend Deployment:

1. **Railway'a kaydolun**: https://railway.app
2. **Yeni Project** oluşturun
3. **Deploy from GitHub repo** seçin ve backend klasörünü seçin
4. **Environment Variables** ekleyin:
   - `DATABASE_URL`: MySQL connection string (Railway'den MySQL ekleyebilirsiniz)
   - `JWT_SECRET`: Güvenli bir secret key
   - `PORT`: 4000 (Railway otomatik port atar)
   - `NODE_ENV`: production

5. **Build Settings**:
   - Root Directory: `apps/backend`
   - Build Command: `cd ../.. && pnpm install && pnpm --filter backend build`
   - Start Command: `cd apps/backend && pnpm start`

6. Railway otomatik olarak bir URL verecek (örn: `https://your-backend.railway.app`)

### Alternatif: Render ile Backend Deployment:

1. https://render.com 'a gidin
2. **New Web Service** oluşturun
3. GitHub repo'nuzu bağlayın
4. Ayarlar:
   - Root Directory: `apps/backend`
   - Build Command: `cd ../.. && pnpm install && pnpm --filter backend build`
   - Start Command: `cd apps/backend && pnpm start`

---

## Adım 3: Frontend'i Vercel'e Deploy Edin

### 3.1 Vercel Hesabı ve Proje Oluşturma

1. **Vercel'e gidin**: https://vercel.com
2. **Sign Up** → GitHub ile giriş yapın
3. **Add New Project** butonuna tıklayın
4. GitHub repository'nizi seçin
5. **Import Project** tıklayın

### 3.2 Vercel Proje Ayarları

**Root Directory:**
- `apps/web-admin` olarak ayarlayın

**Build Settings:**
- Framework Preset: **Vite**
- Build Command: `cd ../.. && pnpm install && pnpm --filter web-admin build`
- Output Directory: `apps/web-admin/dist`
- Install Command: `cd ../.. && pnpm install`

### 3.3 Environment Variables Ekleme

Vercel dashboard'da **Settings** → **Environment Variables** bölümüne gidin ve şunu ekleyin:

```
VITE_API_URL=https://your-backend-url.railway.app
```

**Önemli**: Backend URL'inizin sonunda `/api` olmamalı, sadece base URL (örn: `https://backend.railway.app`)

### 3.4 Deploy

1. **Deploy** butonuna tıklayın
2. Build işlemi tamamlanana kadar bekleyin (2-5 dakika)
3. Deploy tamamlandığında Vercel size bir URL verecek (örn: `https://photo-panel.vercel.app`)

---

## Adım 4: Backend CORS Ayarları

Backend'inizde CORS ayarlarını production URL'lerine göre güncelleyin:

`apps/backend/src/index.ts` dosyasında:

```typescript
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Development
      "https://your-frontend.vercel.app", // Production Vercel URL
    ],
    credentials: true,
  })
);
```

Bu değişikliği yaptıktan sonra backend'i yeniden deploy edin.

---

## Adım 5: Veritabanı Migration

Backend deploy edildikten sonra, veritabanı migration'larını çalıştırın:

Railway/Render terminal'inden:

```bash
cd apps/backend
npx prisma migrate deploy
npx prisma generate
```

---

## ✅ Deployment Kontrol Listesi

- [ ] GitHub repository oluşturuldu ve kod push edildi
- [ ] Backend Railway/Render'da deploy edildi
- [ ] Backend URL alındı ve çalışıyor
- [ ] Backend CORS ayarları güncellendi
- [ ] Frontend Vercel'de deploy edildi
- [ ] Vercel environment variable (`VITE_API_URL`) eklendi
- [ ] Veritabanı migration'ları çalıştırıldı
- [ ] Her iki uygulama da çalışıyor

---

## 🔧 Sorun Giderme

### Frontend API'ye bağlanamıyor

1. `VITE_API_URL` environment variable'ının doğru olduğundan emin olun
2. Backend URL'inin çalıştığını kontrol edin (`https://your-backend.railway.app/api/health`)
3. Browser console'da hata mesajlarını kontrol edin
4. CORS ayarlarının doğru olduğundan emin olun

### Build hatası

1. Vercel build loglarını kontrol edin
2. `pnpm install` komutunun çalıştığından emin olun
3. Monorepo root directory ayarlarını kontrol edin

### Cookie/Session sorunları

1. Backend'de `credentials: true` olduğundan emin olun
2. Frontend'de `withCredentials: true` olduğundan emin olun
3. SameSite cookie ayarlarını kontrol edin

---

## 📝 Production Checklist

- [ ] Environment variables güvenli şekilde ayarlandı
- [ ] API URL'leri production'a göre güncellendi
- [ ] CORS ayarları production domain'leri içeriyor
- [ ] Veritabanı production'da çalışıyor
- [ ] SSL sertifikaları aktif (Vercel ve Railway otomatik sağlar)
- [ ] Test kullanıcısı oluşturuldu
- [ ] Tüm özellikler test edildi

---

## 🔄 Güncellemeler

Kod değişikliklerini GitHub'a push ettiğinizde:
- **Vercel**: Otomatik olarak yeniden deploy eder
- **Railway/Render**: Otomatik deploy ayarı varsa yeniden deploy eder

---

## 📞 Destek

Sorun yaşarsanız:
1. Vercel/Railway loglarını kontrol edin
2. Browser console hatalarını kontrol edin
3. Backend API health endpoint'ini test edin

**Başarılar! 🎉**

