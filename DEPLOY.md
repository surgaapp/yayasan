# 🚀 Panduan Deploy ke VPS Baru

Panduan lengkap memindahkan project **Cahaya Addaroin** ke VPS baru dari repo
[`surgaapp/yayasan`](https://github.com/surgaapp/yayasan).

> **Arsitektur:** Monorepo pnpm + Turborepo
> - `apps/web` — Public CMS (Next.js 16) → port **3000**
> - `apps/admin` — Dashboard admin (Next.js 16) → port **3001**
> - `apps/portal` — Portal jamaah PWA (Next.js 16) → port **3002**
> - `apps/api` — REST API (NestJS 10) → port **4000**
> - `packages/database` — Prisma schema + seed
> - Infra: Postgres 16, MinIO, Redis (via Docker Compose)

---

## 1. Prasyarat di VPS Baru

| Kebutuhan | Versi | Catatan |
|---|---|---|
| OS | Ubuntu 22.04+ | |
| Node.js | **≥ 20.11** (disarankan 22.x) | `nvm` atau aaPanel Node manager |
| pnpm | **9.12.0** | `corepack enable` |
| Docker + Compose | terbaru | untuk Postgres/MinIO/Redis |
| PM2 | terbaru | process manager |
| Nginx / aaPanel | — | reverse proxy + SSL |
| Git | — | |

```bash
# Node via nvm (opsional)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc && nvm install 22

# pnpm
corepack enable && corepack prepare pnpm@9.12.0 --activate

# PM2
npm i -g pm2

# Docker (jika belum)
curl -fsSL https://get.docker.com | sh
```

---

## 2. Clone Repository

```bash
mkdir -p /www/wwwroot && cd /www/wwwroot
git clone https://github.com/surgaapp/yayasan.git cahaya-addaroin
cd cahaya-addaroin
```

> Untuk repo **private**, gunakan Personal Access Token (PAT):
> `git clone https://<USERNAME>:<TOKEN>@github.com/surgaapp/yayasan.git`

---

## 3. Siapkan Environment Variables

```bash
cp .env.example .env
nano .env
```

**WAJIB diganti** (jangan pakai nilai default):

| Variabel | Keterangan |
|---|---|
| `POSTGRES_PASSWORD` | password DB kuat |
| `DATABASE_URL` | sesuaikan user/pass/port |
| `MINIO_ROOT_PASSWORD` | password MinIO kuat |
| `REDIS_PASSWORD` | string random panjang |
| `REDIS_URL` | samakan dengan `REDIS_PASSWORD` |
| `JWT_ACCESS_SECRET` | random **≥ 64 char** |
| `JWT_REFRESH_SECRET` | random **≥ 64 char** (beda dari access) |
| `CORS_ORIGINS` | domain produksi Anda |
| `NEXT_PUBLIC_*_URL` | URL publik produksi |
| `WA_GATEWAY_*` | token gateway WhatsApp |
| `MIDTRANS_*` / `XENDIT_*` / `DUITKU_*` | kredensial payment gateway |

Generate secret acak:
```bash
openssl rand -hex 48   # jalankan 2x untuk JWT_ACCESS & JWT_REFRESH
```

**File env frontend** (dibaca saat build):
```bash
# apps/web/.env.production
echo "NEXT_PUBLIC_API_URL=https://api.cahayaaddaroin.or.id" > apps/web/.env.production

# apps/admin/.env.production
echo "NEXT_PUBLIC_API_URL=https://api.cahayaaddaroin.or.id" > apps/admin/.env.production
```

> ⚠️ File `.env` dan `.env.production` **tidak ikut ter-commit** (sudah di `.gitignore`).
> Harus dibuat manual di setiap VPS.

---

## 4. Jalankan Infrastruktur (Docker)

```bash
pnpm infra:up          # docker compose up -d (Postgres + MinIO + Redis)
docker ps              # pastikan 3 container "healthy"
```

Cek bucket MinIO otomatis dibuat oleh service `minio-init`.

---

## 5. Install Dependencies & Migrasi Database

```bash
pnpm install
pnpm db:generate       # prisma generate
pnpm db:migrate        # prisma migrate deploy (produksi)
pnpm db:seed           # opsional: data awal + akun admin
```

> **Produksi:** gunakan `pnpm --filter @cahaya/database prisma:migrate:deploy`
> (bukan `migrate dev`) agar tidak membuat migration baru.

---

## 6. Build Semua Aplikasi

```bash
pnpm build             # turbo run build (web, admin, portal, api)
```

---

## 7. Jalankan via PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup            # ikuti instruksi yang muncul agar auto-start saat reboot
pm2 status             # semua harus "online"
```

> **Penting:** sesuaikan path Node di `ecosystem.config.js` jika versi berbeda:
> ```js
> const NODE = '/www/server/nodejs/v22.11.0/bin/node';
> ```
> Ganti dengan hasil `which node`.

---

## 8. Setup Nginx / aaPanel (Reverse Proxy)

### Opsi A — aaPanel (GUI)
Untuk **setiap** subdomain, buat site lalu tambah **Reverse Proxy**:

| Domain | Target |
|---|---|
| `cahayaaddaroin.or.id` | `http://127.0.0.1:3000` |
| `admin.cahayaaddaroin.or.id` | `http://127.0.0.1:3001` |
| `portal.cahayaaddaroin.or.id` | `http://127.0.0.1:3002` |
| `api.cahayaaddaroin.or.id` | `http://127.0.0.1:4000` |

Lalu tab **SSL** → Let's Encrypt → aktifkan **Force HTTPS**.

### Opsi B — Nginx manual
```bash
cp infra/nginx/*.conf /www/server/panel/vhost/nginx/
nginx -t && nginx -s reload
```

---

## 9. Arahkan DNS

Buat **A record** untuk semua domain ke IP VPS baru:

```
cahayaaddaroin.or.id        → <IP_VPS_BARU>
www.cahayaaddaroin.or.id    → <IP_VPS_BARU>
admin.cahayaaddaroin.or.id  → <IP_VPS_BARU>
portal.cahayaaddaroin.or.id → <IP_VPS_BARU>
api.cahayaaddaroin.or.id    → <IP_VPS_BARU>
```

---

## 10. Migrasi Data dari VPS Lama (opsional)

Jika ingin memindahkan **data** (bukan hanya kode):

```bash
# === Di VPS LAMA ===
docker exec cahaya-postgres pg_dump -U cahaya cahaya_addaroin > dump.sql
# MinIO: backup volume / folder data
tar czf minio-data.tar.gz -C /var/lib/docker/volumes/cahaya-addaroin_cahaya_minio_data/_data .

# === Di VPS BARU ===
docker exec -i cahaya-postgres psql -U cahaya cahaya_addaroin < dump.sql
```

---

## 11. Update / Redeploy

```bash
cd /www/wwwroot/cahaya-addaroin
git pull origin main
pnpm install
pnpm db:migrate
pnpm build
pm2 reload ecosystem.config.js
```

---

## 12. Troubleshooting

| Masalah | Solusi |
|---|---|
| Port bentrok | ubah port di `ecosystem.config.js` + nginx vhost |
| Prisma error setelah update schema | `pnpm db:generate && pnpm db:migrate` |
| MinIO bucket belum ada | `docker compose -f infra/docker-compose.yml restart minio-init` |
| PM2 tidak jalan saat reboot | `pm2 save && pm2 startup` |
| Build gagal karena env | pastikan `apps/*/.env.production` ada sebelum `pnpm build` |
| `pnpm: command not found` | `corepack enable && corepack prepare pnpm@9.12.0 --activate` |

---

## Checklist Cepat

- [ ] Node ≥ 20.11, pnpm 9.12, Docker, PM2 terinstall
- [ ] `git clone` repo `surgaapp/yayasan`
- [ ] `.env` dibuat & semua secret diganti
- [ ] `apps/web/.env.production` & `apps/admin/.env.production` dibuat
- [ ] `pnpm infra:up` → 3 container healthy
- [ ] `pnpm install && pnpm db:generate && pnpm db:migrate`
- [ ] `pnpm build`
- [ ] `pm2 start ecosystem.config.js && pm2 save && pm2 startup`
- [ ] Nginx reverse proxy + SSL untuk 4 domain
- [ ] DNS A record diarahkan ke IP VPS baru
