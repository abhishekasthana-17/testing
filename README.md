# BEAM Wallet - Full Stack Application

A complete full-stack application with React frontend, Node.js backend, and Strapi CMS.

## 🚀 Quick Deploy to Vercel

### Option 1: Deploy All Components (Recommended)

1. **Fork/Clone this repository**
2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will automatically detect the monorepo structure

3. **Deploy Frontend:**
   - Project Name: `beam-frontend`
   - Framework: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Deploy Backend:**
   - Project Name: `beam-backend` 
   - Framework: Other
   - Root Directory: `backend`
   - Build Command: `npm install`

### Option 2: Manual Deployment

#### Frontend Deployment
```bash
cd frontend
npm install
npm run build
# Deploy the dist/ folder to Vercel
```

#### Backend Deployment
```bash
cd backend
# Deploy directly to Vercel using the existing vercel.json
```

## 🔧 Environment Variables Setup

### Frontend Environment Variables
```env
VITE_API_URL=https://your-backend.vercel.app
VITE_NEWSLETTER_API_URL=https://your-backend.vercel.app
VITE_STRAPI_URL=https://fortunate-flower-1807835526.strapiapp.com
VITE_STRAPI_API_TOKEN=your_strapi_api_token_here
```

## 🌐 Live URLs
- **CMS**: `https://fortunate-flower-1807835526.strapiapp.com/admin`
Set these in your Vercel frontend project:

```env
VITE_API_URL=https://your-backend.vercel.app
VITE_NEWSLETTER_API_URL=https://your-backend.vercel.app
VITE_STRAPI_URL=https://strapi.beamwallet.com
VITE_STRAPI_API_TOKEN=your_strapi_api_token_here
```

### Backend Environment Variables
Set these in your Vercel backend project:

```env
PORT=3001
POSTMARK_API_KEY=your_postmark_api_key
APPLICATION_EMAIL_TO=hr@beamwallet.com
CAREER_APPLICATION_EMAIL_TO=hr@beamwallet.com
FRONTEND_URL=https://your-frontend.vercel.app
GOOGLE_APPS_SCRIPT_WEBAPP_URL=your_google_apps_script_url
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=your_aws_region
AWS_S3_BUCKET=your_s3_bucket_name
```

## 📁 Project Structure

```
BeamSourceCode/
├── frontend/           # React + Vite Application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vercel.json    # Frontend deployment config
├── backend/           # Node.js API Server
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── vercel.json    # Backend deployment config
├── Beam-CMS/          # Strapi CMS (deploy separately)
└── vercel.json        # Root monorepo config
```

## 🌐 Live URLs

After deployment, you'll have:
- **Frontend**: `https://your-frontend.vercel.app`
- **Backend API**: `https://your-backend.vercel.app`
- **CMS**: `https://strapi.beamwallet.com` (already deployed)

## 🔗 Post-Deployment Steps

1. **Update CORS Origins**: Update the `allowedOrigins` array in `backend/server.js` with your new Vercel URLs
2. **Test API Endpoints**: Verify all API endpoints work with your new backend URL
3. **Update Frontend Config**: Ensure frontend environment variables point to your new backend
4. **Test CMS Connection**: Verify Strapi integration works with the new frontend

This repo contains three parts:

- `frontend` (Vite + React) — public website
- `Beam-CMS` (Strapi) — content management
- `backend` (Express) — forms/email and misc APIs

## Prerequisites

- Node.js 18+
- npm 9+
- For Strapi production: a DB (e.g., Postgres/MySQL) or SQLite for dev

## Environment files

Do NOT commit real secrets. Share `.env` securely. Examples to start:

Frontend (`frontend/.env.example`):

```
VITE_STRAPI_URL=https://your-strapi.example.com
VITE_API_URL=https://sitebackend.beamwallet.com
```

Strapi (`Beam-CMS/.env` — see `Beam-CMS/.env.example` for keys):

```
HOST=0.0.0.0
PORT=1337
APP_KEYS=...comma,separated,keys
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
ENCRYPTION_KEY=...
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
JWT_SECRET=...
```

Backend (`backend/.env.example`):

```
PORT=3001
POSTMARK_API_KEY=change-me
FRONTEND_URL=https://www.beamwallet.com
```

## How to run (development)

Terminal 1 — Strapi (CMS):

```
cd Beam-CMS
npm install
npm run develop
```

Terminal 2 — Backend (Express):

```
cd backend
npm install
npm run dev
```

Terminal 3 — Frontend (Vite):

```
cd frontend
npm install
npm run dev
```

## Build & Deploy (frontend)

```
cd frontend
npm run build
# Upload contents of frontend/dist to your static host
```