# Environment Variables Kurulum Rehberi

## 1. Prisma Environment Variables

`packages/prisma/.env` dosyası oluşturun:

```env
DATABASE_URL="mysql://kullanici_adi:sifre@localhost:3306/photo_panel"
```

**Örnek:**
```env
DATABASE_URL="mysql://root:123456@localhost:3306/photo_panel"
```

## 2. Backend Environment Variables

`apps/backend/.env` dosyası oluşturun:

```env
DATABASE_URL="mysql://kullanici_adi:sifre@localhost:3306/photo_panel"
JWT_SECRET="gizli-jwt-anahtari-buraya-gelir-en-az-32-karakter"
PORT=4000
NODE_ENV=development
```

**Önemli Notlar:**
- `DATABASE_URL` Prisma `.env` dosyasındakiyle aynı olmalı
- `JWT_SECRET` için güçlü bir rastgele string kullanın (en az 32 karakter)

**JWT_SECRET Oluşturma:**

**Linux/Mac:**
```bash
openssl rand -base64 32
```

**Windows PowerShell:**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**Örnek .env dosyası:**
```env
DATABASE_URL="mysql://root:123456@localhost:3306/photo_panel"
JWT_SECRET="aB3xY9mK2pL8nQ5rT7vW1zC4dF6gH0jK3lM9nP2qR5sT8uV1wX4yZ7aB0cD3eF6gH9"
PORT=4000
NODE_ENV=development
```


