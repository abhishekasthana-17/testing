S3 Hosting Guide

Prerequisites
- AWS CLI installed and configured (`aws --version`, `aws configure`).
- An S3 bucket name and region (e.g., `beam-site-prod` in `us-east-1`).
- For SPA routing, decide between direct S3 Website hosting (public bucket) or CloudFront in front of a private bucket.

Build the site
- From `frontend/`: `npm run build`
- Output appears in `frontend/dist/`

Option A — S3 Website (simple, public bucket)
1) Create the bucket
   - `aws s3api create-bucket --bucket <BUCKET_NAME> --region <REGION>`
   - If not `us-east-1`: add `--create-bucket-configuration LocationConstraint=<REGION>`
2) Enable static website hosting
   - `aws s3 website s3://<BUCKET_NAME>/ --index-document index.html --error-document index.html`
3) Allow public read via bucket policy
   - Edit repo root `s3-bucket-policy.json` to use your bucket name.
   - Apply policy: `aws s3api put-bucket-policy --bucket <BUCKET_NAME> --policy file://s3-bucket-policy.json`
4) Upload the build
   - Sync all assets: `npm run deploy:s3` (set `S3_BUCKET=<BUCKET_NAME>`)
   - Set HTML no-cache (optional): `npm run deploy:s3:html` (uses `S3_BUCKET`)
5) Site URL
   - Website endpoint: `http://<BUCKET_NAME>.s3-website-<REGION>.amazonaws.com`

Option B — CloudFront + S3 (recommended, private bucket)
1) Create the bucket (keep Block Public Access ON).
2) Upload build: `npm run deploy:s3` (requires permission to write).
3) Create a CloudFront distribution with the bucket as origin.
   - Use Origin Access Control (OAC) to restrict S3 access to CloudFront.
   - Add custom error responses mapping 403 and 404 to `/index.html` with 200 to support SPA routes.
4) After deploys, invalidate cache: `npm run deploy:cf:invalidate` (set `CF_DISTRIBUTION_ID`).

Environment variables used by scripts
- `S3_BUCKET`: target bucket name (e.g., `beam-site-prod`).
- `CF_DISTRIBUTION_ID`: CloudFront distribution ID (optional, for invalidation).

Notes
- SPA routing: S3 Website hosting uses the error-document to route unknown paths to `index.html`. CloudFront needs custom error responses.
- Caching: hashed assets can be cached long-term by default. `deploy:s3:html` sets `no-cache` for `index.html` to ensure fast updates.
- Robots/Sitemap: ensure `dist/robots.txt` and `dist/sitemap.xml` are present; they’ll be uploaded via sync.