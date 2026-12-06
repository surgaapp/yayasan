#!/usr/bin/env bash
# =====================================================
# CAHAYA ADDAROIN — Deploy Script
# Pemakaian:
#   ./scripts/deploy.sh dev    # deploy branch develop ke VPS dev
#   ./scripts/deploy.sh prod   # deploy branch main ke VPS prod
# =====================================================
set -euo pipefail

ENV="${1:-}"
case "$ENV" in
  dev)  BRANCH="develop" ;;
  prod) BRANCH="main" ;;
  *)
    echo "❌ Pemakaian: $0 {dev|prod}"
    exit 1
    ;;
esac

# Pindah ke root project (folder induk dari scripts/)
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "======================================================"
echo "🚀 Deploy [$ENV] — branch: $BRANCH"
echo "   Dir: $ROOT_DIR"
echo "======================================================"

# 1) Ambil kode terbaru
echo "▶ [1/6] git fetch & checkout $BRANCH"
git fetch origin "$BRANCH"
git checkout "$BRANCH"
git pull origin "$BRANCH"

# 2) Install dependencies
echo "▶ [2/6] pnpm install"
pnpm install --frozen-lockfile

# 3) Generate Prisma client
echo "▶ [3/6] prisma generate"
pnpm db:generate

# 4) Migrasi database (deploy = tanpa membuat migration baru)
echo "▶ [4/6] prisma migrate deploy"
pnpm --filter @cahaya/database prisma:migrate:deploy

# 5) Build semua app
echo "▶ [5/6] build"
pnpm build

# 6) Reload PM2 (zero-downtime)
echo "▶ [6/6] pm2 reload"
if pm2 describe cahaya-api >/dev/null 2>&1; then
  pm2 reload ecosystem.config.js
else
  pm2 start ecosystem.config.js
fi
pm2 save

echo "======================================================"
echo "✅ Deploy [$ENV] selesai."
echo "======================================================"
