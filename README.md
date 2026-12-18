# Fiverr Clone (Full-Stack)

Modern teknolojilerle geliştirilmiş full-stack **Fiverr** klonu. Kullanıcıların kayıt olup giriş yapabildiği, satıcı hesabı oluşturup hizmet (gig) ekleyebildiği, hizmetleri arayabildiği, detaylarını inceleyebildiği ve kendi hizmetlerini yönetebildiği tam kapsamlı bir web uygulamasıdır.

## Ekran Görünütüsü

![](./fiver.gif)

## Özellikler

- **Kimlik Doğrulama (Authentication & Authorization):** JWT tabanlı, HTTP-only cookie destekli kayıt, giriş, çıkış ve profil doğrulama.
- **Satıcı & Hizmet (Gig) Yönetimi:** Satıcı hesapları yeni hizmet oluşturabilir, kapak görseli ve galeri görselleri yükleyebilir ve kendi hizmetlerini silebilir.
- **Görsel Yükleme:** Multer ve Cloudinary entegrasyonu ile profil fotoğrafı ve hizmet görselleri buluta yüklenir.
- **Arama ve Filtreleme:** Kategori ve anahtar kelime bazlı hizmet arama ve listeleme.
- **Güvenlik & Performans:** `express-rate-limit` ile istek sınırlama (rate limiting), `bcrypt` ile parola şifreleme, merkezi hata yönetimi ve CORS yapılandırması.
- **Modern Arayüz:** React 19, Tailwind CSS v4, TanStack Query ve React Router v7 ile hızlı ve duyarlı kullanıcı deneyimi.

## Kullanılan Teknolojiler

### Backend (`api/`)

- **Node.js & Express 5** — REST API sunucusu
- **TypeScript** — Tip güvenli geliştirme
- **MongoDB & Mongoose** — Veritabanı ve şema modelleme
- **JSON Web Token (JWT) & Cookie Parser** — Oturum yönetimi
- **Bcrypt** — Parola hashleme
- **Multer & Cloudinary** — Dosya ve görsel yükleme
- **Express Rate Limit** — İstek hız sınırlama

### Frontend (`client/`)

- **React 19 & TypeScript** — Kullanıcı arayüzü
- **Vite 8** — Geliştirme ve derleme aracı
- **Tailwind CSS v4** — Stil ve tasarım sistemi
- **React Router DOM v7** — Sayfa yönlendirme
- **TanStack React Query v5** — Sunucu durumu ve önbellekleme
- **Axios** — HTTP istekleri
- **React Toastify** — Bildirimler
- **Splide.js** — Görsel slider / carousel

## Proje Yapısı

```text
fiverr/
├── api/                    # Express + TypeScript + MongoDB Backend
│   ├── src/
│   │   ├── config/         # Ortam değişkenleri yapılandırması
│   │   ├── controllers/    # Auth ve Gig iş mantığı
│   │   ├── middlewares/    # Auth koruma ve hata yönetimi
│   │   ├── models/         # Mongoose modelleri (User, Gig)
│   │   ├── routes/         # API rotaları
│   │   ├── types/          # TypeScript tipleri
│   │   ├── utils/          # Cloudinary, Multer, Rate Limit vb. yardımcılar
│   │   └── server.ts       # Sunucu giriş noktası
│   └── package.json
└── client/                 # React + TypeScript + Vite Frontend
    ├── src/
    │   ├── components/     # Header, Footer, Card, Form, Loader, Error
    │   ├── pages/          # Home, Login, Register, Search, Detail, AddGig, MyGigs
    │   ├── service/        # Axios ve API servisleri
    │   ├── types/          # TypeScript tipleri
    │   └── utils/          # Sabitler, config ve yardımcı fonksiyonlar
    └── package.json
```

## Kurulum ve Çalıştırma

### Gereksinimler

- **Node.js** (v18+ önerilir)
- **MongoDB** (Yerel veya MongoDB Atlas)
- **Cloudinary** hesabı (Görsel yükleme için)

### 1. Projeyi Klonlayın

```bash
git clone <repo-url>
cd fiverr
```

### 2. Backend (`api`) Kurulumu

```bash
cd api
npm install
```

`api/.env` dosyasını oluşturun ve aşağıdaki değişkenleri doldurun:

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

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

### 3. Frontend (`client`) Kurulumu

Yeni bir terminal açın:

```bash
cd client
npm install
```

`client/.env` dosyasını oluşturun:

```env
VITE_API_URL=http://localhost:4040/api
```

Uygulamayı başlatın:

```bash
npm run dev
```

Frontend varsayılan olarak `http://localhost:5173` adresinde çalışacaktır.

## API Endpointleri

### Sağlık Kontrolü

| Metot | Endpoint      | Açıklama                                |
| ----- | ------------- | --------------------------------------- |
| `GET` | `/api/health` | Sunucunun çalışma durumunu kontrol eder |

### Kimlik Doğrulama (`/api/auth`)

| Metot  | Endpoint             | Koruma          | Açıklama                                              |
| ------ | -------------------- | --------------- | ----------------------------------------------------- |
| `POST` | `/api/auth/register` | Rate Limit      | Yeni kullanıcı kaydı (`profilePicture` dosya desteği) |
| `POST` | `/api/auth/login`    | Rate Limit      | Kullanıcı girişi                                      |
| `POST` | `/api/auth/logout`   | Rate Limit      | Oturum kapatma                                        |
| `GET`  | `/api/auth/profile`  | JWT (`protect`) | Giriş yapan kullanıcının profil bilgisi               |

### Hizmetler (`/api/gigs`)

| Metot    | Endpoint        | Koruma          | Açıklama                                               |
| -------- | --------------- | --------------- | ------------------------------------------------------ |
| `GET`    | `/api/gigs`     | Rate Limit      | Tüm hizmetleri listeler / filtreler                    |
| `POST`   | `/api/gigs`     | JWT (`protect`) | Yeni hizmet oluşturur (`coverImage`, `images` desteği) |
| `GET`    | `/api/gigs/:id` | Rate Limit      | Belirli bir hizmetin detaylarını getirir               |
| `DELETE` | `/api/gigs/:id` | JWT (`protect`) | Hizmeti siler                                          |

## Frontend Sayfaları

| Rota          | Sayfa         | Açıklama                                                 |
| ------------- | ------------- | -------------------------------------------------------- |
| `/`           | Ana Sayfa     | Hero alanı, kategoriler ve bilgi bölümleri               |
| `/login`      | Giriş         | Kullanıcı giriş sayfası                                  |
| `/register`   | Kayıt         | Standart veya satıcı hesabı oluşturma                    |
| `/search`     | Arama         | Hizmet arama ve kategori filtreleme                      |
| `/detail/:id` | Hizmet Detayı | Hizmet görselleri, açıklaması, paket ve satıcı bilgileri |
| `/add-gig`    | Hizmet Ekle   | Satıcılar için yeni hizmet oluşturma formu               |
| `/my-gigs`    | Hizmetlerim   | Satıcının kendi hizmetlerini görüntüleme ve silme        |

## Alt Dizin Dokümantasyonları

- [API Dokümantasyonu](./api/README.md)
- [Client Dokümantasyonu](./client/README.md)
