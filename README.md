# Yayasan Cahaya Addaroin — Aplikasi Terpadu

> 📚 **Dokumentasi terkait:**
> - [`DEPLOY.md`](./DEPLOY.md) — panduan deploy ke VPS baru
> - [`ENVIRONMENTS.md`](./ENVIRONMENTS.md) — strategi dev vs prod (branch, env, CI/CD)

Monorepo aplikasi terpadu untuk **Yayasan Cahaya Addaroin** dengan 4 modul:

| Modul | Deskripsi |
|---|---|
| **CMS** | Website publik (post, halaman, galeri foto/video, menu) — mirip WordPress |
| **Sosial** | Donasi (manual & payment gateway), event santunan/khitanan masal, portal & pendaftaran penerima santunan |
| **Pendidikan** | Khusus TPA: pendaftaran murid baru, portal orang tua, portal guru, notifikasi WA |
| **Keagamaan** | Jamaah pengajian rutin mingguan, pendaftaran, notifikasi jadwal |

## Stack

- **Backend**: NestJS 10 + Prisma 5 + PostgreSQL 16
- **Frontend**: Next.js 16 + React 19 + Tailwind 3
- **Storage**: MinIO (S3-compatible)
- **Cache/Queue**: Redis 7
- **Auth**: JWT + Refresh Token (rotasi otomatis)
- **Notifikasi**: WhatsApp Gateway (`wa.surganet.id`) + In-App
- **Payment**: Midtrans, Xendit, Duitku, manual transfer
- **Monorepo**: Turborepo + pnpm workspaces

## Struktur

```
cahaya-addaroin/
├── apps/
│   ├── api/         # NestJS API → :4000  (api.cahayaaddaroin.or.id)
│   ├── web/         # CMS publik → :3000  (cahayaaddaroin.or.id)
│   ├── admin/       # Dashboard → :3001  (admin.cahayaaddaroin.or.id)
│   └── portal/      # PWA portal → :3002 (portal.cahayaaddaroin.or.id)
├── packages/
│   ├── database/    # Prisma schema + client
│   ├── ui/          # shadcn-style komponen bersama
│   ├── config/      # Tailwind preset + tsconfig base
│   └── types/       # Tipe bersama (ApiResponse, AuthUser, dll)
├── infra/
│   ├── docker-compose.yml   # Postgres + MinIO + Redis
│   └── nginx/               # Vhost reverse proxy untuk aaPanel
└── ecosystem.config.js      # PM2 process file (production)
```

## Persyaratan Sistem

- Node.js **20+** (sudah ada di server: `/www/server/nodejs/`)
- pnpm **9+** → `npm i -g pnpm@9.12.0`
- Docker + Docker Compose (untuk Postgres/MinIO/Redis)
- aaPanel (sudah terpasang)

## Setup Awal

```bash
cd /www/wwwroot/cahaya-addaroin

# 1) Install dependencies
pnpm install

# 2) Salin & isi env
cp .env.example .env
# Edit JWT_SECRET, MIDTRANS_*, XENDIT_*, DUITKU_*, WA_GATEWAY_TOKEN

# 3) Jalankan infrastruktur (Postgres + MinIO + Redis)
pnpm infra:up
# tunggu ~10 detik sampai healthy
docker ps

# 4) Generate Prisma client + migrasi schema + seed data awal
pnpm db:generate
pnpm db:migrate
pnpm db:seed

# 5) Jalankan dev mode (semua app paralel)
pnpm dev
```

Akses lokal:

- API: <http://localhost:4000/api/v1>  · Swagger: <http://localhost:4000/docs>
- Web: <http://localhost:3000>
- Admin: <http://localhost:3001>
- Portal: <http://localhost:3002>
- MinIO Console: <http://localhost:9101> (`cahaya_admin` / `cahaya_secret_change_me`)

### Kredensial default (dari seed)

```
Email   : admin@cahayaaddaroin.or.id
Password: Admin@2026
```

> **Wajib ganti password setelah login pertama!**

## Deploy ke Production (aaPanel)

### A. Build seluruh aplikasi

```bash
cd /www/wwwroot/cahaya-addaroin
pnpm build
```

### B. Jalankan via PM2

```bash
npm i -g pm2
pm2 start ecosystem.config.js
pm2 save
pm2 startup   # ikuti instruksi yang muncul
```

### C. Setup Vhost di aaPanel

Untuk **setiap** subdomain (`cahayaaddaroin.or.id`, `admin.*`, `portal.*`, `api.*`):

1. Buka aaPanel → **Website** → **Add Site** → isi domain → **Submit** (boleh kosongkan PHP)
2. Klik **Settings** site tersebut → tab **Reverse Proxy** → **Add Reverse Proxy**:
   - Proxy Name: `cahaya`
   - Target URL:
     - `http://127.0.0.1:3000` untuk `cahayaaddaroin.or.id`
     - `http://127.0.0.1:3001` untuk `admin.cahayaaddaroin.or.id`
     - `http://127.0.0.1:3002` untuk `portal.cahayaaddaroin.or.id`
     - `http://127.0.0.1:4000` untuk `api.cahayaaddaroin.or.id`
   - Send Domain: `$host`
   - Submit.
3. Tab **SSL** → Let's Encrypt → centang semua subdomain → **Apply** → aktifkan **Force HTTPS**.

> Alternatif: Salin file dari `infra/nginx/*.conf` ke `/www/server/panel/vhost/nginx/` lalu `nginx -t && nginx -s reload`.

### D. Penting: arahkan domain ke server

Pastikan A record DNS untuk:

```
cahayaaddaroin.or.id        → IP server
www.cahayaaddaroin.or.id    → IP server
admin.cahayaaddaroin.or.id  → IP server
portal.cahayaaddaroin.or.id → IP server
api.cahayaaddaroin.or.id    → IP server
```

## Konfigurasi Penting di `.env`

| Var | Contoh | Keterangan |
|---|---|---|
| `DATABASE_URL` | `postgresql://cahaya:secret@127.0.0.1:5433/cahaya_addaroin` | Postgres dari docker |
| `JWT_SECRET` | (random 64-char) | **Ganti!** |
| `S3_ENDPOINT` | `http://127.0.0.1:9100` | MinIO |
| `S3_BUCKET` | `cahaya-media` | otomatis dibuat |
| `WA_GATEWAY_URL` | `https://wa.surganet.id/send-message` | Gateway WA Anda |
| `WA_GATEWAY_TOKEN` | (token bearer) | dari panel WA |
| `MIDTRANS_SERVER_KEY` / `_CLIENT_KEY` | dari dashboard Midtrans | sandbox/production |
| `XENDIT_SECRET_KEY` | dari dashboard Xendit | |
| `DUITKU_MERCHANT_CODE` / `DUITKU_API_KEY` | dari dashboard Duitku | |

## Webhook Payment Gateway

Daftarkan URL berikut di dashboard masing-masing PG:

| Gateway | Webhook URL |
|---|---|
| Midtrans | `https://api.cahayaaddaroin.or.id/api/v1/donations/webhook/midtrans` |
| Xendit   | `https://api.cahayaaddaroin.or.id/api/v1/donations/webhook/xendit` |
| Duitku   | `https://api.cahayaaddaroin.or.id/api/v1/donations/webhook/duitku` |

## Skrip pnpm utama

```bash
pnpm dev              # dev semua app
pnpm build            # build semua app
pnpm lint             # lint semua
pnpm typecheck        # typecheck semua
pnpm db:generate      # prisma generate
pnpm db:migrate       # prisma migrate dev
pnpm db:seed          # seed data awal
pnpm db:studio        # Prisma Studio (UI database)
pnpm infra:up         # docker compose up -d
pnpm infra:down       # docker compose down
pnpm infra:logs       # tail logs container
```

## Modul → Fitur Ringkas

### CMS (`apps/web` + `apps/admin/src/app/dashboard/posts`)

- Post (artikel & program), Halaman, Kategori (tree), Tag
- Galeri foto & video (Gallery + GalleryItem)
- Media library via MinIO
- Site Settings (nama yayasan, logo, sosial media, dll)
- Menu builder

### Sosial (`apps/web/donasi` + `apps/admin/dashboard/donations`)

- Kampanye donasi
- Donasi via PG (Midtrans/Xendit/Duitku) **atau** manual transfer (admin konfirmasi)
- Event santunan / khitanan masal + pendaftaran online
- Pengajuan penerima santunan (publik) → review admin → database penerima → riwayat penyaluran

### Pendidikan TPA

- Pendaftaran murid baru (form publik) → notif WA ke ortu otomatis
- Portal Ortu: lihat absensi anak, nilai, pengumuman
- Portal Guru: input absensi (auto-WA ortu jika tidak hadir), input nilai, broadcast pengumuman
- Tahun ajaran, kelas, jadwal pelajaran

### Keagamaan

- Jamaah pengajian rutin
- Pendaftaran jamaah (form publik)
- Grup pengajian + sesi mingguan
- Broadcast WA otomatis ketika sesi baru dijadwalkan
- Absensi jamaah

## Notifikasi WhatsApp

Format payload yang dikirim ke `WA_GATEWAY_URL`:

```json
{ "sender": "<WA_GATEWAY_SENDER>", "number": "62xxxx", "message": "..." }
```

dengan header `Authorization: Bearer <WA_GATEWAY_TOKEN>`.

Trigger otomatis WA:

- Konfirmasi donasi diterima
- Approve pendaftaran murid baru
- Absensi murid (alpha/sakit/izin) → WA ke ortu
- Sesi pengajian baru → broadcast ke semua jamaah grup

## Troubleshooting

**Postgres tidak konek di port 5433**: aaPanel mungkin sudah pakai 5432; container kita pakai 5433. Pastikan `.env` `DATABASE_URL` arahkan ke `:5433`.

**MinIO bucket belum ada**: jalankan `docker compose -f infra/docker-compose.yml restart minio-init`.

**Prisma error setelah update schema**: `pnpm db:generate && pnpm db:migrate`.

**Port bentrok dengan service aaPanel lain**: ubah port di `apps/*/package.json` dan `ecosystem.config.js` + nginx vhost.

## Lisensi

Internal — Yayasan Cahaya Addaroin © 2026
