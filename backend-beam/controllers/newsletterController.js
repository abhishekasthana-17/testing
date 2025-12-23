const { addNewsletterToGoogleSheet } = require('../services/googleSheetsService');
const { logConsent } = require('../services/consentService');

const newsletterSubscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      // Log non-consent due to missing email
      await logConsent({
        consentGiven: false,
        category: 'newsletter',
        page: req.headers.referer || 'unknown',
        email: null,
        ip: req.ip,
        ua: req.headers['user-agent'] || '',
        reason: 'missing_email'
      });
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      // Log non-consent due to invalid email format
      await logConsent({
        consentGiven: false,
        category: 'newsletter',
        page: req.headers.referer || 'unknown',
        email,
        ip: req.ip,
        ua: req.headers['user-agent'] || '',
        reason: 'invalid_email'
      });
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }

    // Always attempt to add email to Google Sheet
    await addNewsletterToGoogleSheet([email, new Date().toISOString()]);

    // Return success ONLY if the write succeeded
    res.status(200).json({
      success: true,
      message: 'Successfully subscribed to newsletter'
    });

    // Log consent server-side (success)
    await logConsent({
      consentGiven: true,
      category: 'newsletter',
      page: req.headers.referer || 'unknown',
      email,
      ip: req.ip,
      ua: req.headers['user-agent'] || ''
    });

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    // Log non-consent due to server error
    await logConsent({
      consentGiven: false,
      category: 'newsletter',
      page: req.headers.referer || 'unknown',
      email: req.body?.email || null,
      ip: req.ip,
      ua: req.headers['user-agent'] || '',
      reason: 'newsletter_write_failed'
    });
    return res.status(500).json({
      success: false,
      message: 'Failed to subscribe to newsletter'
    });
  }
};

module.exports = {
  handleNewsletter: newsletterSubscribe,
  subscribe: newsletterSubscribe
};