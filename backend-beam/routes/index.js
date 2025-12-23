const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const controllersPath = path.join(__dirname, '../controllers');

// Replace express-fileupload with multer for robust multipart parsing on apply endpoints
const multer = require('multer');
const storage = multer.memoryStorage();
const uploadFields = multer({ storage }).fields([
  { name: 'cv', maxCount: 1 },
  { name: 'coverLetter', maxCount: 1 }
]);

fs.readdirSync(controllersPath).forEach(file => {
  if (file.endsWith('Controller.js')) {
    const controller = require(path.join(controllersPath, file));
    const routeName = file.replace('Controller.js', '').toLowerCase();

    Object.entries(controller).forEach(([fnName, handler]) => {
      if (fnName === 'default' || fnName.startsWith('handle')) {
        if (routeName === 'apply') {
          router.post(`/${routeName}`, uploadFields, handler);
          console.log(`✅ Mounted POST /api/${routeName} (multer)`);
        } else {
          router.post(`/${routeName}`, handler);
          console.log(`✅ Mounted POST /api/${routeName}`);
        }
      } else {
        router.post(`/${routeName}/${fnName}`, handler);
        console.log(`✅ Mounted POST /api/${routeName}/${fnName}`);
      }
    });
  }
});

// ✅ Aliases to match frontend form paths (prevent 404s)
try {
  const { handleLsSubmission } = require('../controllers/lsInstallationController');
  router.post('/installation', handleLsSubmission);
  console.log('✅ Alias mounted POST /api/installation');
} catch {}

try {
  const { handleOsSubmission } = require('../controllers/osInstallationController');
  router.post('/os-installation', handleOsSubmission);
  console.log('✅ Alias mounted POST /api/os-installation');
} catch {}

try {
  const { handleLpSubmission, technologyPartnershipSubmission } = require('../controllers/localPartnerController');
  router.post('/local-partner', handleLpSubmission);
  console.log('✅ Alias mounted POST /api/local-partner');
  router.post('/technology-partnerships', technologyPartnershipSubmission);
  console.log('✅ Alias mounted POST /api/technology-partnerships');
} catch {}

try {
  const { handleInvestorForm } = require('../controllers/investorController');
  router.post('/investor', handleInvestorForm);
  console.log('✅ Alias mounted POST /api/investor');
} catch {}

try {
  const { handleCareerApplication } = require('../controllers/careerApplicationController');
  // Map '/career-apply' to career application handler without multer to accept JSON bodies
  router.post('/career-apply', handleCareerApplication);
  console.log('✅ Alias mounted POST /api/career-apply (career handler, JSON)');
} catch {}

try {
  const { handleContact } = require('../controllers/contactController');
  router.post('/contact', handleContact);
  console.log('✅ Alias mounted POST /api/contact');
} catch {}

// ✅ Cookie consent logging endpoint
try {
  const { handleConsentLog } = require('../controllers/consentController');
  router.post('/log-consent', handleConsentLog);
  console.log('✅ Alias mounted POST /api/log-consent');
} catch (err) {
  console.warn('⚠️ Consent logging route not mounted:', err.message);
}

try {
  const { handleNewsletter, subscribe } = require('../controllers/newsletterController');
  router.post('/newsletter', handleNewsletter);
  router.post('/newsletter/subscribe', subscribe);
  console.log('✅ Alias mounted POST /api/newsletter and /api/newsletter/subscribe');
} catch {}

try {
  const { handleHelpCenterSubmission } = require('../controllers/helpCenterController');
  router.post('/help-center', handleHelpCenterSubmission);
  router.post('/helpcenter', handleHelpCenterSubmission);
  router.post('/helpcenter/handleHelpCenterSubmission', handleHelpCenterSubmission);
  console.log('✅ Alias mounted POST /api/help-center, /api/helpcenter, and /api/helpcenter/handleHelpCenterSubmission');
} catch (err) {
  console.warn('⚠️ Help Center alias not mounted:', err.message);
}

module.exports = router;