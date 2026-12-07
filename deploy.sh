#!/usr/bin/env bash
# Deploy amrthabit.com: sync site/ to S3, invalidate CloudFront. There is no build step.
# Uses the scoped IAM profile; see the aws skill.
set -euo pipefail
cd "$(dirname "$0")"

PROFILE=amrthabit-deploy
BUCKET=s3://amrthabit.com
DIST_ID=E2AOZ72PC8R9GV
HTML=(--content-type "text/html; charset=utf-8" --cache-control "public,max-age=0,must-revalidate")

aws s3 sync site/ "$BUCKET" --profile "$PROFILE" --delete \
  --cache-control "public,max-age=0,must-revalidate"

# the origin serves exact keys, so /ar and PPL Tally's App Store pages need extensionless copies
for page in ar ppltally/privacy-policy ppltally/support; do
  aws s3 cp "site/$page.html" "$BUCKET/$page" --profile "$PROFILE" "${HTML[@]}"
done

# earlier versions: their folder address (/history/07/) needs its own key too
for dir in site/history/*/; do
  aws s3api put-object --bucket "${BUCKET#s3://}" --key "${dir#site/}" --body "$dir/index.html" \
    --profile "$PROFILE" "${HTML[@]}" >/dev/null
done

aws cloudfront create-invalidation --profile "$PROFILE" \
  --distribution-id "$DIST_ID" --paths "/*" \
  --query "Invalidation.[Id,Status]" --output text

echo "deployed: https://amrthabit.com"
