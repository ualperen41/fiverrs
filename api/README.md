# Fiverr Clone — API

Express 5, TypeScript ve MongoDB (Mongoose) ile geliştirilmiş REST API servisi.

## Kurulum

```bash
npm install
```

## Ortam Değişkenleri (`.env`)

`api/.env` dosyası oluşturup aşağıdaki alanları doldurun:

```env
MONGO_URI=mongodb://localhost:27017/fiverr
PORT=4040
NODE_ENV=development
CLIENT_URL=http://localhost:5173

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_SECRET=your_cloudinary_api_secret

JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES=7d

AUTH_LIMIT_MS=900000
AUTH_LIMIT_MAX=20
GLOBAL_LIMIT_MS=900000
GLOBAL_LIMIT_MAX=100
```

## Çalıştırma

```bash
npm run dev
```

## Endpointler

- `GET /api/health` — Sunucu durum kontrolü
- `POST /api/auth/register` — Kullanıcı kaydı (`multipart/form-data`, `profilePicture`)
- `POST /api/auth/login` — Kullanıcı girişi
- `POST /api/auth/logout` — Çıkış
- `GET /api/auth/profile` — Aktif kullanıcı profili (JWT gerekir)
- `GET /api/gigs` — Hizmet listeleme / arama
- `POST /api/gigs` — Yeni hizmet oluşturma (`coverImage`, `images` — JWT gerekir)
- `GET /api/gigs/:id` — Hizmet detayı
- `DELETE /api/gigs/:id` — Hizmet silme (JWT gerekir)
