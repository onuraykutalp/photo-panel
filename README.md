# Photo Panel - Fotoğraf Yönetim Sistemi

Modern bir fotoğraf yönetim ve satış sistemi. Fotoğraf yükleme, baskı takibi, kasa yönetimi ve kullanıcı yönetimi özelliklerine sahiptir.

## 🛠️ Teknolojiler

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Zustand, React Router
- **Backend**: Express.js, TypeScript, Prisma ORM
- **Veritabanı**: MySQL
- **Paket Yöneticisi**: pnpm (workspaces)

## 📋 Gereksinimler

Projeyi çalıştırmadan önce aşağıdaki yazılımların yüklü olması gerekmektedir:

- **Node.js** (v18 veya üzeri)
- **pnpm** (v10 veya üzeri) - `npm install -g pnpm` ile yükleyebilirsiniz
- **MySQL** (v8.0 veya üzeri)

## 🚀 Kurulum Adımları

### 1. Projeyi İndirin

```bash
git clone <repository-url>
cd photo-panel
```

### 2. Bağımlılıkları Yükleyin

Proje root dizininde:

```bash
pnpm install
```

Bu komut tüm workspace'lerdeki (backend, web-admin, packages) bağımlılıkları yükleyecektir.

### 3. Veritabanı Kurulumu

#### 3.1 MySQL Veritabanı Oluşturun

MySQL'e bağlanın ve yeni bir veritabanı oluşturun:

```sql
CREATE DATABASE photo_panel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 3.2 Environment Variables Ayarlayın

`packages/prisma/` dizininde `.env` dosyası oluşturun:

```bash
cd packages/prisma
```

`.env` dosyasını oluşturup aşağıdaki içeriği ekleyin:

```env
DATABASE_URL="mysql://kullanici_adi:sifre@localhost:3306/photo_panel"
```

**Örnek:**
```env
DATABASE_URL="mysql://root:123456@localhost:3306/photo_panel"
```

> ⚠️ **Önemli**: `kullanici_adi`, `sifre` ve `photo_panel` değerlerini kendi MySQL bilgilerinize göre değiştirin.

#### 3.3 Prisma Migration'ları Çalıştırın

```bash
cd packages/prisma
npx prisma migrate dev
```

Bu komut:
- Veritabanı şemasını oluşturacak
- Tüm tabloları oluşturacak
- Prisma Client'ı generate edecek

#### 3.4 (Opsiyonel) Seed Verileri Yükleyin

Eğer test verileri yüklemek isterseniz:

```bash
npx prisma db seed
```

### 4. Backend Kurulumu

#### 4.1 Backend Environment Variables

`apps/backend/` dizininde `.env` dosyası oluşturun:

```bash
cd apps/backend
```

`.env` dosyasını oluşturup aşağıdaki içeriği ekleyin:

```env
DATABASE_URL="mysql://kullanici_adi:sifre@localhost:3306/photo_panel"
JWT_SECRET="gizli-jwt-anahtari-buraya-gelir-en-az-32-karakter"
PORT=4000
NODE_ENV=development
```

> ⚠️ **Önemli**: 
> - `DATABASE_URL` değerini Prisma `.env` dosyasındakiyle aynı yapın
> - `JWT_SECRET` için güçlü bir rastgele string kullanın (en az 32 karakter)

**JWT_SECRET oluşturma örneği:**
```bash
# Linux/Mac
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

#### 4.2 Backend'i Başlatın

Yeni bir terminal penceresi açın ve:

```bash
cd apps/backend
pnpm dev
```

Backend `http://localhost:4000` adresinde çalışacaktır.

### 5. Frontend Kurulumu

#### 5.1 Frontend'i Başlatın

Yeni bir terminal penceresi açın ve:

```bash
cd apps/web-admin
pnpm dev
```

Frontend `http://localhost:5173` adresinde çalışacaktır.

> 💡 **Not**: Eğer backend farklı bir port'ta çalışıyorsa, frontend'deki API URL'lerini güncellemeniz gerekebilir. Dosyalar:
> - `apps/web-admin/src/api/http.ts`
> - `apps/web-admin/src/components/**/*.tsx` (içinde `API_URL` veya `localhost:4000` geçen dosyalar)

## 📁 Proje Yapısı

```
photo-panel/
├── apps/
│   ├── backend/          # Express.js backend
│   │   ├── src/
│   │   │   ├── auth/     # Authentication routes
│   │   │   ├── middleware/
│   │   │   └── index.ts  # Ana server dosyası
│   │   └── uploads/      # Yüklenen fotoğraflar
│   └── web-admin/        # React frontend
│       └── src/
│           ├── components/
│           ├── pages/
│           └── store/
├── packages/
│   ├── prisma/           # Prisma schema ve migrations
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── types/            # Paylaşılan TypeScript tipleri
└── package.json          # Root package.json (workspaces)
```

## 🔐 İlk Kullanıcı Oluşturma

Sistem ilk kurulumda boş bir veritabanı ile gelir. İlk admin kullanıcısını oluşturmak için:

### Yöntem 1: Backend API ile (Önerilen)

Backend çalışırken, bir HTTP client (Postman, Insomnia, veya curl) kullanarak:

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin",
    "username": "admin",
    "password": "admin123",
    "role": "ADMIN"
  }'
```

### Yöntem 2: Prisma Studio ile

```bash
cd packages/prisma
npx prisma studio
```

Prisma Studio açıldığında `User` tablosuna gidip manuel olarak kullanıcı ekleyebilirsiniz. Şifreyi hash'lemek için backend'deki bcrypt kullanmanız gerekir.

## 🎯 Kullanım

1. Frontend'i açın: `http://localhost:5173`
2. Oluşturduğunuz admin kullanıcısı ile giriş yapın
3. Sistem hazır!

### Özellikler

- **Fotoğraf Yönetimi**: Fotoğraf yükleme, listeleme, detay görüntüleme
- **Baskı Takibi**: Fotoğrafları basıldı olarak işaretleme
- **Kasa Yönetimi**: Satış kayıtları, günlük kapanış
- **Kullanıcı Yönetimi**: Kullanıcı ekleme, düzenleme, silme
- **Masa Yönetimi**: Masaları yönetme

## 🐛 Sorun Giderme

### Veritabanı Bağlantı Hatası

- MySQL servisinin çalıştığından emin olun
- `.env` dosyasındaki `DATABASE_URL` değerini kontrol edin
- Kullanıcı adı ve şifrenin doğru olduğundan emin olun

### Port Zaten Kullanılıyor

Backend için farklı bir port kullanmak isterseniz:

```bash
# .env dosyasında
PORT=4001
```

Frontend'deki API URL'lerini de güncellemeyi unutmayın.

### Prisma Client Hatası

```bash
cd packages/prisma
npx prisma generate
```

### CORS Hatası

Backend'deki `apps/backend/src/index.ts` dosyasında CORS origin'i kontrol edin:

```typescript
origin: "http://localhost:5173", // Frontend port'unuzla eşleşmeli
```

## 📝 Geliştirme

### Yeni Migration Oluşturma

```bash
cd packages/prisma
npx prisma migrate dev --name migration_adi
```

### Prisma Studio ile Veritabanını Görüntüleme

```bash
cd packages/prisma
npx prisma studio
```

### Production Build

**Backend:**
```bash
cd apps/backend
pnpm build
pnpm start
```

**Frontend:**
```bash
cd apps/web-admin
pnpm build
```

Build çıktısı `apps/web-admin/dist` dizininde olacaktır.

## 📄 Lisans

ISC

## 👥 Katkıda Bulunanlar

[Proje sahibi adı]

---

**Sorularınız için**: [GitHub Issues](repository-url/issues)

