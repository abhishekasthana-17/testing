// Configuration settings for the application
require('dotenv').config();

module.exports = {
  // Server configuration
  server: {
    port: process.env.PORT || 3001,
  },

  // Postmark configuration
  postmark: {
    apiKey: (process.env.POSTMARK_API_KEY || '').trim(),
    apiUrl: 'https://api.postmarkapp.com/email',
    messageStream: ((process.env.POSTMARK_MESSAGE_STREAM || '').trim() || 'outbound'),
    fromEmail: 'site@beamwallet.com',
    replyEmail: 'participate@beamwallet.com',
  },

  // Email destinations based on subject (Contact Us form)
  subjectToEmail: {
    'General Information': 'contato@beamwallet.com',
    'Investors': 'investidores@beamwallet.com',
    'Local Partners': 'local@beamwallet.com',
    'Recruiting': 'hr@beamwallet.com',
    'Recruitment': 'hr@beamwallet.com',
    'Support': 'suporte@beamwallet.com',
    'Contact Form': 'suporte@beamwallet.com',
  },

  // Email destinations for other forms
  applicationEmailTo: process.env.APPLICATION_EMAIL_TO || 'hr@beamwallet.com',
  careerApplicationEmailTo: process.env.CAREER_APPLICATION_EMAIL_TO || 'hr@beamwallet.com',
  investorEmailTo: process.env.INVESTOR_EMAIL_TO || 'investidores@beamwallet.com',
  localPartnerEmailTo: process.env.LOCAL_PARTNER_EMAIL_TO || 'local@beamwallet.com',
  technologyPartnershipsEmailTo: process.env.TECHNOLOGY_PARTNERSHIPS_EMAIL_TO || 'engenharia@beamwallet.com',
  lsInstallationEmailTo: process.env.LS_INSTALLATION_EMAIL_TO || 'lojalocal@beamwallet.com',
  osInstallationEmailTo: process.env.OS_INSTALLATION_EMAIL_TO || 'lojaonline@beamwallet.com',

  // CORS configuration
  cors: {
    origin: [
      'https://beamwallet.com',
      'https://www.beamwallet.com',
      'http://localhost:3000',
      'https://beammainhost.vercel.app',
      'https://arin-jade.vercel.app',
      'http://localhost:5173',
      'https://secureapi.beamwallet.com',
      ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL.replace(/\/$/, '')] : [])
    ],
    methods: ['GET', 'POST', 'OPTIONS'],
    credentials: true,
  },

  // AWS S3 configuration for logging
  aws: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    s3Region: process.env.AWS_S3_REGION,
    s3BucketName: process.env.S3_CONSENT_BUCKET,

  },

  // Google Apps Script Web App for Sheets logging (optional)
  google: {
    appsScriptWebAppUrl: process.env.GOOGLE_APPS_SCRIPT_WEBAPP_URL,
  },
};
