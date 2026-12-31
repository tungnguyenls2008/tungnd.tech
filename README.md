# tungnd.tech — personal portfolio

Source for **https://tungnd.tech** — a static, handwritten-style portfolio (Vue 3 + Vite) written by Nguyen Duc Tung.

## Where it lives (AWS)

The site was previously only present as untracked files in `doantu-v2/site/`, deployed to AWS account `641830597299` (profile `portfolio`):

| Piece | Resource |
|---|---|
| Hosting (private S3 origin) | bucket `tungnd-tech-portfolio` (`ap-southeast-1`) |
| CDN + HTTPS | CloudFront distribution `E1GCBRGE88KNVB` (`du37je2ix3ai3.cloudfront.net`) with OAC + ACM cert (`tungnd.tech`, `www.tungnd.tech`) |
| DNS | Route53 hosted zone `Z1032610H5HN8FKSVPTN` (`tungnd.tech`) — A/AAAA aliases to CloudFront |
| Related redirect | `doantu.vn` → `tungnd.tech` (`doantu-vn-redirect` bucket + CloudFront `E1518I4U1W8DSP`) |

The deployed artifact is just the Vite `dist/` build (26 files) synced to the bucket by `deploy.sh`.

## Local development

```bash
npm install
npm run dev      # Vite dev server
npm run build    # outputs dist/
npm run preview  # preview dist/
```

## Deploy

`deploy.sh` syncs `dist/` to S3 and invalidates CloudFront. It uses the `portfolio` AWS profile by default (override `AWS_PROFILE`, `BUCKET`, `DISTRIBUTION_ID`):

```bash
export PATH="$HOME/.awscli/bin:$HOME/.node/bin:$PATH"   # AWS CLI + Linux node for this machine
PATH="$HOME/.awscli/bin:$HOME/.node/bin:$PATH" AWS_PROFILE=portfolio ./deploy.sh
```

On this machine: AWS CLI is at `~/.awscli/bin/aws` (not on PATH by default), Linux node is at
`~/.node/bin/node` (not on PATH), and the AWS credentials are in `~/.aws/credentials` under
profile `[portfolio]`. `npm run build` needs the Linux node on PATH (the Windows npm cannot build
from a WSL path).

## Structure

- `index.html` — Vite entry (SEO meta, fonts)
- `src/` — Vue 3 components (incl. `ThemeChooser.vue`, `CraftSection.vue`, `ArchitectureSection.vue`, `CommandPalette.vue`, `UtilityDock.vue`, `ScrollProgress.vue`), composables (incl. `useLenis.js`, `useMotionPreference.js`, `useTheme.js`), i18n (`en.json`, `vi.json`), styles (`assets/styles/`, incl. `themes.css`), public runtime config `config.js`
- **Themes:** header/mobile chooser switches between Classic (default), Digital, Designer, Sketch, Swiss Print and Glass Sunset — see `DESIGN-REVIEW.md`
- `public/` — fonts, CV PDF (`NGUYEN-DUC-TUNG.pdf`), flags, robots.txt, favicon, profile photo, craft case-study covers (`images/craft/`) and vendored Lenis (`vendor/lenis.min.js`)
- `cv-src/` — CV HTML source + profile photo
- `deploy.sh` — S3 sync + CloudFront invalidation
- `DESIGN-REVIEW.md` — UI design review and enhancement backlog

## Notes

- Design review (2026-12-31) found concrete enhancement opportunities — see `DESIGN-REVIEW.md`.
- `.gitignore` excludes `node_modules`, `dist`, `.cvtools` and `public/_cvbuild`.


## Contact form backend (AWS serverless, no secrets in the browser)

- Frontend posts JSON to the public Lambda Function URL in `src/config.js` (endpoint URL is public, not a credential).
- **AWS Lambda** `tungnd-contact-handler` (`ap-southeast-1`, Python 3.12) validates the payload server-side, stores it in **DynamoDB** table `tungnd-contact` (`id` partition key, PAY_PER_REQUEST), and sends an email via **SES** using its IAM execution role (`tungnd-contact-lambda-role`).
- CORS on the Function URL allows `https://tungnd.tech`, `https://www.tungnd.tech`, `http://localhost:4173`.
- **SES:** domain `tungnd.tech` is verified (DKIM CNAMEs in Route53) and sender is `Tung Nguyen <hello@tungnd.tech>` with Reply-To = visitor email; verification-email address `tungnguyenls2008@gmail.com` is also verified for sandbox sending. Lambda stores `emailSent`, `emailMessageId` and `emailError` on every row and logs outcomes to CloudWatch.
- **Contact form copy** is plain-language for visitors; technical details live here and in the Stack architecture panel.
- **Notification email:** SES sends a branded HTML email (plain-text fallback included) built by `infra/lambda/email_template.py` (tracked alongside `infra/lambda/index.py`); design uses inline CSS/table layout for Gmail/Outlook compatibility.
- Inspect submissions: `aws dynamodb scan --table-name tungnd-contact --profile portfolio --region ap-southeast-1`.


## Growth / SEO / conversion (2026-12-31)

- Routes: `/`, `/services`, `/resume`, `/hire/laravel-developer-vietnam`, `/hire/php-solution-architect`, `/hire/ai-augmented-developer`, `/notes`, `/notes/aws-full-stack-on-pennies`, `/notes/ai-augmented-delivery` + `/vi/...` counterparts.
- `./deploy.sh` now builds → runs `scripts/prerender.py` (18 static HTML pages + `sitemap.xml`) → uploads HTML with no-cache. CloudFront Function `tungnd-rewrite-index` (setup once via `scripts/setup-cloudfront-function.sh`) rewrites extensionless/directory paths to `index.html`.
- Static assets: `public/resume.txt`, `public/resume.json`, `public/tung-nguyen.vcf`, `public/og-image.png` (`scripts/generate-og.py`).
- Contact Lambda (`infra/lambda/index.py`) handles `kind: contact | cv_request | event`; stores extras (`topic`, `preferredDate`, `preferredTime`, `service`, `ref`, `utm_*`) and analytics events in DynamoDB `tungnd-analytics` (TTL 90 days). SES production access is enabled and visitor auto-replies are attempted (recorded as `autoReplySent`). Check stats: `aws dynamodb scan --table-name tungnd-analytics --profile portfolio --region ap-southeast-1`.
