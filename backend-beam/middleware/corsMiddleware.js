const cors = require('cors');
const config = require('../config/config');

// Build dynamic origin validator to support S3/CloudFront/Beamwallet/localhost
const isAllowedOrigin = (origin) => {
  if (!origin) return true; // allow non-browser clients

  const allowed = Array.isArray(config?.cors?.origin) ? new Set(config.cors.origin) : new Set();
  if (allowed.has(origin)) return true;

  const patterns = [
    /^https?:\/\/([^.]+\.)?beamwallet\.com(:\d+)?$/i,
    /^https?:\/\/localhost(:\d+)?$/i,
    /^https?:\/\/127\.0\.0\.1(:\d+)?$/i,
    /^https?:\/\/([^.]+\.)?cloudfront\.net(:\d+)?$/i,
    /^https?:\/\/[^/]+\.s3-website[.-][^/]+\.amazonaws\.com(:\d+)?$/i,
    /^https?:\/\/([^.]+\.)?vercel\.app(:\d+)?$/i,
  ];

  return patterns.some((re) => re.test(origin));
};

// Configure CORS options
const corsOptions = {
  origin: (origin, callback) => {
    try {
      const ok = isAllowedOrigin(origin);
      callback(null, ok);
    } catch (e) {
      callback(e);
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 204,
};

const corsMiddleware = cors(corsOptions);

// Wrap with fallback for OPTIONS requests
module.exports = (req, res, next) => {
  corsMiddleware(req, res, () => {
    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    next();
  });
};
