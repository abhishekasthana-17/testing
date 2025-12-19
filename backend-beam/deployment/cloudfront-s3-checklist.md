CloudFront + S3 Production Checklist

Frontend (S3)
- Create an S3 bucket for the frontend (e.g., beamwallet-frontend-prod).
- Enable bucket versioning; keep object ownership Bucket owner preferred.
- Use Origin Access Control (OAC) or Origin Access Identity (OAI) — block public access.
- Upload the built site (`frontend/dist`) to the bucket path.
- Optional: Enable static website hosting (index.html, error.html) if not using CloudFront.
- S3 CORS (minimal): allow `GET,HEAD` from your domain; do not allow `POST`.

CloudFront (Frontend Distribution)
- Create a distribution pointing to the S3 bucket origin.
- Set Origin to S3 bucket with OAC/OAI; block public access at S3.
- Add `Alternate domain names (CNAMEs)` like `beamwallet.com`, `www.beamwallet.com`.
- Attach an ACM certificate in us-east-1 for your domain(s).
- Default behavior: `GET,HEAD`, redirect HTTP to HTTPS, cache policy CachingOptimized.
- Enable Brotli/Gzip compression; set Default Root Object to `index.html`.
- SPA routing: configure a custom error response (404 → 200) serving `/index.html`.
- Invalidate cache after deploy (e.g., `/*`).

Optional: CloudFront for API
- If fronting the EC2/Nginx backend, add a second origin (e.g., api.beamwallet.com).
- Add a behavior for `/api/*` pointing to the API origin.
- Methods: `GET,HEAD,OPTIONS,POST`.
- Origin protocol: HTTPS only. Viewer protocol: Redirect HTTP to HTTPS.
- Cache policy: disable caching (TTL=0) or use `CachingDisabled`.
- Forward headers: include `Origin`, `Access-Control-Request-Method`, `Access-Control-Request-Headers`.

Backend (EC2/Nginx)
- Ensure `VITE_API_URL` in frontend points to your API base URL.
- CORS on backend allows `https://beamwallet.com`, CloudFront domain, and localhost.
- Support OPTIONS preflight requests and `Content-Type: application/json`.
- Trust proxy is enabled (if behind Nginx/ALB) and HTTPS used end-to-end.

DNS & SSL
- Create A/AAAA records for `beamwallet.com` and `www.beamwallet.com` to CloudFront.
- Create A/AAAA/CNAME records for `api.beamwallet.com` to EC2/ALB/CloudFront as applicable.
- Verify ACM validation (DNS) and auto-renewal.

Deployment Workflow
- Build frontend: `npm run build` in `frontend`.
- Sync to S3: `aws s3 sync frontend/dist s3://<bucket>/ --delete`.
- Invalidate CloudFront: `aws cloudfront create-invalidation --distribution-id <ID> --paths "/*"`.
- Restart backend (PM2 or systemd) after environment changes.

Validation
- Open site and verify HTTPS, no mixed-content errors.
- Test forms: contact, investor, local-partner, installation, apply, newsletter.
- Check network tab for 200/204 responses and correct CORS headers.
- Confirm emails delivered via Postmark and Sheets entries created.