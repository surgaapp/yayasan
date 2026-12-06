# 🌍 Strategi Environment — Dev vs Prod

Dokumen ini menjelaskan cara kerja dua environment: **VPS ini = DEV**, **VPS baru = PROD**.

---

## 1. Ringkasan

| Aspek | 🟢 DEV (VPS ini) | 🔴 PROD (VPS baru) |
|---|---|---|
| **Branch** | `develop` | `main` |
| **Domain** | `dev.cahayaaddaroin.or.id` | `cahayaaddaroin.or.id` |
| **Admin** | `admin-dev.cahayaaddaroin.or.id` | `admin.cahayaaddaroin.or.id` |
| **Portal** | `portal-dev.cahayaaddaroin.or.id` | `portal.cahayaaddaroin.or.id` |
| **API** | `api-dev.cahayaaddaroin.or.id` | `api.cahayaaddaroin.or.id` |
| **Env file** | `.env.development` | `.env.production` |
| **Database** | `cahaya_addaroin_dev` | `cahaya_addaroin` |
| **Payment** | sandbox (`*_IS_PRODUCTION=false`) | production (`*_IS_PRODUCTION=true`) |
| **Deploy** | otomatis saat push `develop` | otomatis saat push `main` (+ approval) |

> ⚠️ **JWT secret WAJIB berbeda** antara dev & prod. Kalau dev bocor, prod tetap aman.

---

## 2. Alur Branch

```
main      ──●──────────────●──────────►  PROD (auto-deploy ke VPS prod)
             ╲            ╱
develop   ────●──●──●──●──●───────────►  DEV  (auto-deploy ke VPS ini)
               ╲ ╱
feature/*  ─────●─────────────────────►  PR → develop
```

- **`feature/xxx`** → kerja harian, buat PR ke `develop`.
- **`develop`** → diuji di VPS dev.
- **`main`** → production. Merge dari `develop` setelah lolos uji.

---

## 3. File Environment

Template (di-commit, aman):
```
.env.example                 # referensi umum
.env.development.example     # template dev
.env.production.example      # template prod
```

File asli (TIDAK di-commit, buat manual di tiap VPS):
```
.env.development   → di VPS dev
.env.production    → di VPS prod
```

### Setup di VPS dev (ini)
```bash
cp .env.development.example .env.development
nano .env.development   # isi secret asli
```

### Setup di VPS prod (baru)
```bash
cp .env.production.example .env.production
nano .env.production    # isi secret asli
```

> Frontend Next.js membaca env saat **build**. Pastikan `apps/web/.env.production`
> dan `apps/admin/.env.production` berisi `NEXT_PUBLIC_API_URL` yang benar
> sebelum `pnpm build`.

---

## 4. Deploy Manual

Script `scripts/deploy.sh` menangani seluruh proses:

```bash
./scripts/deploy.sh dev    # pull develop → install → migrate → build → pm2 reload
./scripts/deploy.sh prod   # pull main    → install → migrate → build → pm2 reload
```

---

## 5. Deploy Otomatis (GitHub Actions)

| Workflow | Trigger | Target |
|---|---|---|
| `.github/workflows/ci.yml` | PR / push ke `develop` & `main` | build & typecheck |
| `.github/workflows/deploy-dev.yml` | push ke `develop` | VPS dev |
| `.github/workflows/deploy-prod.yml` | push ke `main` | VPS prod |

### Secrets yang perlu diisi di GitHub
**Settings → Secrets and variables → Actions:**

| Secret | Keterangan |
|---|---|
| `DEV_SSH_HOST` | IP/host VPS dev |
| `DEV_SSH_USER` | user SSH VPS dev |
| `DEV_SSH_KEY` | private key SSH VPS dev |
| `DEV_SSH_PORT` | port SSH (opsional, default 22) |
| `DEV_APP_DIR` | path project di VPS dev |
| `PROD_SSH_HOST` | IP/host VPS prod |
| `PROD_SSH_USER` | user SSH VPS prod |
| `PROD_SSH_KEY` | private key SSH VPS prod |
| `PROD_SSH_PORT` | port SSH (opsional, default 22) |
| `PROD_APP_DIR` | path project di VPS prod |

### Proteksi deploy prod (disarankan)
**Settings → Environments → `production` → Required reviewers** → tambahkan diri Anda.
Dengan ini, deploy ke prod butuh approval manual sebelum jalan.

---

## 6. Checklist Migrasi VPS ini → DEV

Karena VPS ini **sekarang menjalankan prod**, urutannya:

1. **Siapkan VPS prod dulu** (lihat `DEPLOY.md`) — jangan matikan VPS ini.
2. Pindahkan data prod (database + media) ke VPS prod.
3. Setelah prod jalan & DNS pindah ke VPS prod:
   - Di VPS ini: `git checkout develop`
   - Buat `.env.development` dari template
   - (Opsional) reset database dev: `pnpm --filter @cahaya/database prisma migrate reset`
   - Arahkan DNS `dev.*` ke VPS ini
   - Update vhost nginx ke domain `dev.*`
4. Aktifkan GitHub Actions secrets.

---

## 7. Aturan Penting

- ❌ Jangan pernah commit `.env.development` / `.env.production` (sudah di `.gitignore`).
- ❌ Jangan pakai JWT secret yang sama di dev & prod.
- ❌ Jangan test payment production di dev — pakai sandbox.
- ✅ Selalu uji di `develop`/VPS dev sebelum merge ke `main`.
- ✅ Backup database prod rutin (cron `pg_dump`).
