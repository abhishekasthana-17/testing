# BEAM Wallet Backend

This is the backend API for the BEAM Wallet website, which handles contact form submissions using the Postmark email API.

## Setup

1. Install dependencies:

```
npm install
```

2. Create a `.env` file in the root directory using the `.env.example` as a template:

```
# Server Configuration
PORT=3001

# Postmark API Configuration
POSTMARK_API_KEY=your_postmark_api_key_here

# CORS Configuration (Frontend URL)
FRONTEND_URL=https://www.beamwallet.com

# Google Sheets (Newsletter)
GOOGLE_SERVICE_ACCOUNT_JSON=<JSON string | base64 | /path/to/creds.json>
GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id
GOOGLE_SHEETS_RANGE="Sheet1!A:B" # optional, will auto-detect if omitted

# Optional Apps Script fallback (public web app URL)
GOOGLE_APPS_SCRIPT_WEBAPP_URL=https://script.google.com/.../exec

# AWS (optional S3 logging)
AWS_S3_REGION=eu-central-1
AWS_S3_BUCKET_NAME=your-bucket-name
```

3. Replace `your_postmark_api_key_here` with your actual Postmark API key.

## Running the Server

Development mode:

```
npm run dev
```

Production mode:

```
npm start
```

## Deploying on EC2

- Use Node.js 18+ and run `npm ci` to install dependencies.
- Set env vars above (prefer a `.env` file or systemd/PM2 environment).
- Behind Nginx/ALB, the server trusts proxy (`app.set('trust proxy', 1)`).
- CORS allows Beamwallet domains, localhost, S3 static site endpoints, and CloudFront.
- Health check: `GET /` returns 200 with a simple message.
- API base path: all endpoints are under `/api` (e.g., `/api/contact`).

### Example Nginx config

```
server {
  listen 80;
  server_name api.beamwallet.com;

  location / {
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Host $host;
    proxy_pass http://127.0.0.1:3001;
  }
}
```

### Required Env Checklist

- `POSTMARK_API_KEY` — required for email sending.
- `FRONTEND_URL` — optional; adds to allowed CORS origins.
- `GOOGLE_SERVICE_ACCOUNT_JSON` — required for newsletter Sheets integration.
  - Supports a full JSON string, base64-encoded JSON, or a JSON file path.
- `GOOGLE_SHEETS_SPREADSHEET_ID` — spreadsheet target; defaults to a dev sheet if omitted.
- `GOOGLE_SHEETS_RANGE` — optional A1 range (auto-detects first sheet if omitted).
- `GOOGLE_APPS_SCRIPT_WEBAPP_URL` — optional fallback for newsletter writes.
- `AWS_S3_REGION` and `AWS_S3_BUCKET_NAME` — optional for S3 logging.

## Production Process Manager

Choose one approach:

PM2
- Config: `deployment/pm2-ecosystem.config.js`
- Start: `pm2 start backend1/deployment/pm2-ecosystem.config.js --env production`
- Persist: `pm2 save && pm2 startup`

systemd
- Unit: `deployment/beamwallet-backend.service`
- Install: `sudo cp backend1/deployment/beamwallet-backend.service /etc/systemd/system/`
- Adjust paths (`WorkingDirectory`, `EnvironmentFile`, `ExecStart`) to your server
- Enable: `sudo systemctl daemon-reload && sudo systemctl enable --now beamwallet-backend`
- Logs: `journalctl -u beamwallet-backend -f`

## CloudFront + S3

See `deployment/cloudfront-s3-checklist.md` for a step-by-step setup, including:
- S3 bucket and OAC/OAI configuration
- CloudFront distribution settings (caching, SPA routing, SSL)
- Optional API behavior for `/api/*` with headers for CORS
- DNS and ACM certificate guidance
- Deployment workflow and validation checklist

## CORS

- The backend dynamically allows:
  - `https://beamwallet.com`, `https://www.beamwallet.com`, and subdomains.
  - `localhost` and `127.0.0.1` with any port.
  - Any S3 static site endpoint like `http://<bucket>.s3-website-<region>.amazonaws.com`.
  - Any CloudFront distribution domain.
- Preflight requests are handled via `OPTIONS`.

## API Endpoints

### Contact Form Submission

`POST /api/contact`

Request Body:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "subject": "Support",
  "message": "Hello, I need help with..."
}
```

Response:

```json
{
  "success": true,
  "message": "Your message has been sent successfully!"
}
```

## Email Routing

The backend routes emails to different addresses based on the subject:

- General Information: info@beamwallet.com
- Investors: investors@beamwallet.com
- Local Partners: partners@beamwallet.com
- Recruiting: careers@beamwallet.com
- Support: support@beamwallet.com

Each submission sends two emails:

1. The form data to the appropriate department email
2. A confirmation email to the user who submitted the form
