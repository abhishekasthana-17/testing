const config = require('../config/config');

// Minimal consent logger; extend to S3 or Google Apps Script if envs provided
exports.handleConsentLog = async (req, res) => {
  try {
    const { consentGiven, category, page, email, timestamp } = req.body || {};

    // Basic validation: require a boolean consent flag
    if (typeof consentGiven !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'Invalid request: consentGiven boolean is required.'
      });
    }

    // Create a simple log entry
    const entry = {
      timestamp: timestamp || new Date().toISOString(),
      consentGiven,
      category: category || 'general',
      page: page || req.headers.referer || 'unknown',
      email: email || null,
      ip: req.ip,
      ua: req.headers['user-agent'] || ''
    };

    // For now, just log to stdout; drop-in for S3/Sheets later
    console.log('📜 Consent log:', entry);

    // Optional: if S3 is configured, you could write a JSON line to a bucket
    // Optional: if Google Apps Script URL is set, POST entry there

    return res.status(200).json({ success: true, message: 'Consent logged' });
  } catch (err) {
    console.error('❌ Consent logging error:', err);
    return res.status(500).json({ success: false, message: 'Failed to log consent' });
  }
};

module.exports = {
  handleConsentLog: exports.handleConsentLog,
};