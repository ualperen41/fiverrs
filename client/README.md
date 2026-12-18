# Fiverr Clone — Client

React 19, TypeScript, Vite ve Tailwind CSS v4 ile geliştirilmiş frontend uygulaması.

## Kurulum

```bash
npm install
```

## Ortam Değişkenleri (`.env`)

`client/.env` dosyası oluşturup API adresini tanımlayın:

```env
VITE_API_URL=http://localhost:4040/api
```

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu başlatır |
| `npm run build` | TypeScript kontrolü yapar ve production build alır |
| `npm run preview` | Alınan production build'i önizler |
| `npm run lint` | ESLint ile kod denetimi yapar |

## Sayfalar

- `/` — Ana Sayfa
- `/login` — Giriş Yap
- `/register` — Kayıt Ol
- `/search` — Hizmet Arama
- `/detail/:id` — Hizmet Detayı
- `/add-gig` — Yeni Hizmet Ekle
- `/my-gigs` — Hizmetlerim
