#!/usr/bin/env bash
#
# Deploy the static portfolio to AWS (S3 + CloudFront).
#
# Usage:
#   ./deploy.sh                # build + upload + invalidate
#   SKIP_BUILD=1 ./deploy.sh   # upload existing dist/ without rebuilding
#
# Requires: aws CLI configured with a profile that can write to the bucket
# and create CloudFront invalidations. Override defaults via env vars below.

set -euo pipefail

# --- Config (override via environment) -------------------------------------
AWS_PROFILE="${AWS_PROFILE:-portfolio}"
BUCKET="${BUCKET:-tungnd-tech-portfolio}"
DISTRIBUTION_ID="${DISTRIBUTION_ID:-E1GCBRGE88KNVB}"
DIST_DIR="${DIST_DIR:-dist}"
# ---------------------------------------------------------------------------

export AWS_PROFILE

cd "$(dirname "$0")"

if [ "${SKIP_BUILD:-0}" != "1" ]; then
  echo "==> Building site..."
  npm run build
fi

if [ ! -d "$DIST_DIR" ]; then
  echo "ERROR: build output '$DIST_DIR' not found." >&2
  exit 1
fi

echo "==> Syncing hashed assets (long cache)..."
aws s3 sync "$DIST_DIR/" "s3://$BUCKET/" \
  --delete \
  --exclude "index.html" \
  --exclude "robots.txt" \
  --exclude "*.pdf" \
  --cache-control "public,max-age=31536000,immutable"

if compgen -G "$DIST_DIR/**/*.pdf" > /dev/null 2>&1 || compgen -G "$DIST_DIR/*.pdf" > /dev/null 2>&1; then
  echo "==> Uploading PDFs (short cache, mutable filenames)..."
  # cp (not sync) so headers are always (re)applied even when bytes are unchanged.
  aws s3 cp "$DIST_DIR/" "s3://$BUCKET/" \
    --recursive \
    --exclude "*" \
    --include "*.pdf" \
    --content-type "application/pdf" \
    --cache-control "public,max-age=3600,must-revalidate"
fi

echo "==> Uploading index.html (no-cache)..."
aws s3 cp "$DIST_DIR/index.html" "s3://$BUCKET/index.html" \
  --cache-control "no-cache,no-store,must-revalidate" \
  --content-type "text/html; charset=utf-8"

if [ -f "$DIST_DIR/robots.txt" ]; then
  echo "==> Uploading robots.txt..."
  aws s3 cp "$DIST_DIR/robots.txt" "s3://$BUCKET/robots.txt" \
    --cache-control "public,max-age=3600" \
    --content-type "text/plain; charset=utf-8"
fi

echo "==> Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/*" \
  --query "Invalidation.{Id:Id,Status:Status}" \
  --output table

echo "==> Done. https://tungnd.tech"
