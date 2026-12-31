#!/usr/bin/env bash
# One-time setup: attach the rewrite-index CloudFront Function to the distribution.
set -euo pipefail
AWS_PROFILE="${AWS_PROFILE:-portfolio}"
DISTRIBUTION_ID="${DISTRIBUTION_ID:-E1GCBRGE88KNVB}"
FUNCTION_NAME="${FUNCTION_NAME:-tungnd-rewrite-index}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CODE="$ROOT/infra/cloudfront/rewrite-index.js"
export AWS_PROFILE
AWS="${AWS:-aws}"

if aws cloudfront describe-function --name "$FUNCTION_NAME" >/dev/null 2>&1; then
  ETAG=$(aws cloudfront describe-function --name "$FUNCTION_NAME" --query 'ETag' --output text)
  aws cloudfront update-function --name "$FUNCTION_NAME" --if-match "$ETAG" \
    --function-code "fileb://$CODE" \
    --function-config "Comment=Rewrite extensionless paths to index.html,Runtime=cloudfront-js-2.0" >/dev/null
else
  aws cloudfront create-function --name "$FUNCTION_NAME" \
    --function-code "fileb://$CODE" \
    --function-config "Comment=Rewrite extensionless paths to index.html,Runtime=cloudfront-js-2.0" >/dev/null
fi

ETAG=$(aws cloudfront describe-function --name "$FUNCTION_NAME" --query 'ETag' --output text)
STAGE_ETAG=$(aws cloudfront publish-function --name "$FUNCTION_NAME" --if-match "$ETAG" --query 'FunctionSummary.ETag' --output text)
FUNCTION_ARN=$(aws cloudfront describe-function --name "$FUNCTION_NAME" --stage LIVE --query 'FunctionSummary.FunctionMetadata.FunctionARN' --output text)
echo "Published $FUNCTION_NAME ($FUNCTION_ARN)"

DIST_JSON=$(mktemp)
ETAG_FILE=$(mktemp)
aws cloudfront get-distribution-config --id "$DISTRIBUTION_ID" --query 'DistributionConfig' --output json > "$DIST_JSON"
DIST_ETAG=$(aws cloudfront get-distribution-config --id "$DISTRIBUTION_ID" --query 'ETag' --output text)
python3 - "$DIST_JSON" "$FUNCTION_ARN" <<'PY'
import json, sys
path, arn = sys.argv[1], sys.argv[2]
cfg = json.load(open(path))
cfg.setdefault('DefaultCacheBehavior', {})['FunctionAssociations'] = {
    'Quantity': 1,
    'Items': [{'EventType': 'viewer-request', 'FunctionARN': arn}],
}
json.dump(cfg, open(path, 'w'))
PY
aws cloudfront update-distribution --id "$DISTRIBUTION_ID" --distribution-config "file://$DIST_JSON" --if-match "$DIST_ETAG" --query 'Distribution.Status' --output text
rm -f "$DIST_JSON" "$ETAG_FILE"
