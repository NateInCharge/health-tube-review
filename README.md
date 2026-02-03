# HealthTube Review App

A Next.js app for reviewing HealthTube workflow artifacts from Cloudflare R2 object storage.

## Features

- 📄 View workflow artifacts (script, thumbnail, vo, edit, render)
- 🔒 Vercel Authentication enabled for deployment protection
- 🎨 Clean, dark-themed review interface
- ☁️ Cloudflare R2 for artifact storage

## Routes

- `/` - Home page with workflow lookup
- `/wf/[id]/review/script` - View script artifact
- `/wf/[id]/review/thumbnail` - View thumbnail spec
- `/wf/[id]/review/vo` - View voiceover script
- `/wf/[id]/review/edit` - View edit notes
- `/wf/[id]/review/render` - View render script

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure R2 Credentials

Copy `.env.example` to `.env.local` and add your Cloudflare R2 credentials:

```bash
cp .env.example .env.local
```

Required environment variables:
- `R2_ACCOUNT_ID` - Your Cloudflare account ID
- `R2_ACCESS_KEY_ID` - R2 API token access key ID
- `R2_SECRET_ACCESS_KEY` - R2 API token secret
- `R2_BUCKET_NAME` - Bucket name (default: health-tube-artifacts)

### 3. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000`

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create health-tube-review --public --source=. --push
```

### 2. Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import from GitHub
4. Configure environment variables:
   - `R2_ACCOUNT_ID`
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET_NAME`
5. Click "Deploy"

### 3. Enable Deployment Protection

After deployment:

1. Go to Project Settings → Deployment Protection
2. Enable "Vercel Authentication" (requires Vercel login to view)
3. Optionally enable "Password Protection" (Pro/Enterprise required)

## Uploading Artifacts

Use the upload script to add artifacts to R2:

```bash
# Single artifact
node scripts/upload-artifact.js wf_20260202_220129 script ./script.md

# All workflow artifacts
for stage in script thumbnail vo edit render; do
  node scripts/upload-artifact.js wf_20260202_220129 $stage ./${stage}.md
done
```

## Review Workflow

When an artifact is ready for review:

1. Upload to R2 using the upload script
2. Send Telegram message with links:
   ```
   View: https://<vercel-domain>/wf/<id>/review/<stage>
   Approve: HT <id> <STAGE> approve
   Revise: HT <id> <STAGE> revise
   ```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `R2_ACCOUNT_ID` | Cloudflare account ID | Yes |
| `R2_ACCESS_KEY_ID` | R2 API access key | Yes |
| `R2_SECRET_ACCESS_KEY` | R2 API secret key | Yes |
| `R2_BUCKET_NAME` | R2 bucket name | No (default: health-tube-artifacts) |

## License

MIT
