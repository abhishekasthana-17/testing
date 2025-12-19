require('module-alias/register');
require('dotenv').config();

const express = require('express');
const config = require('./config/config');
const corsMiddleware = require('./middleware/corsMiddleware');

const app = express();
const port = config.server.port || 3001;

// ✅ Middleware
app.set('trust proxy', 1); // behind Nginx/ALB on EC2
app.use(corsMiddleware);
app.options('/*splat', corsMiddleware); // handle CORS preflight for all paths (Express 5)

// 🚀 Increase body parser limits for large form-data (CV uploads etc.)
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// ✅ Request logger
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.url}`);
  next();
});

// ✅ Env sanity check
const sanitize = (v) => (v || '').trim().replace(/^['"`]+|['"`]+$/g, '');
console.log('ENV FRONTEND_URL:', sanitize(process.env.FRONTEND_URL));
console.log('ENV GOOGLE_SHEETS_SPREADSHEET_ID:', sanitize(process.env.GOOGLE_SHEETS_SPREADSHEET_ID));
console.log('ENV GOOGLE_SHEETS_RANGE:', sanitize(process.env.GOOGLE_SHEETS_RANGE));

// ✅ Warn if critical env vars are missing
if (!process.env.POSTMARK_API_KEY) {
  console.warn('⚠️ POSTMARK_API_KEY is not set. Emails will fail.');
}
if (!process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
  console.warn('⚠️ GOOGLE_SERVICE_ACCOUNT_JSON is not set. Newsletter Sheets writes will use bundled fallback or fail.');
}
if (!process.env.GOOGLE_SHEETS_SPREADSHEET_ID) {
  console.warn('⚠️ GOOGLE_SHEETS_SPREADSHEET_ID is not set. Using default ID; set env for production.');
}

// ✅ Centralized API Routes
const allRoutes = require('./routes');
app.use('/api', allRoutes);

// Accept accidental double `/api` prefixes
app.use('/api/api', allRoutes);

// Legacy alias
app.use('/webforms', allRoutes); 

// ✅ Health check
app.get('/', (req, res) => {
  res.status(200).send('Beam Wallet Backend is running via HTTP!');
});

// ✅ Catch-all 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error('🔥 Global error:', err.stack);
  res.status(500).send('Something broke!');
});

// ✅ Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 HTTP Server listening on port ${port}. Ready to be proxied by Nginx.`);
});
