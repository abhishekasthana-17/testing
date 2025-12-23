const axios = require('axios');

/**
 * Minimal consent logging service.
 * Logs to stdout and optionally POSTs to a webhook if CONSENT_LOG_WEBHOOK_URL is set.
 * This avoids any frontend changes by recording consent server-side when newsletter subscribes.
 */
async function logConsent(entry = {}) {
  try {
    const payload = {
      timestamp: entry.timestamp || new Date().toISOString(),
      consentGiven: Boolean(entry.consentGiven),
      category: entry.category || 'newsletter',
      page: entry.page || 'unknown',
      email: entry.email || null,
      ip: entry.ip || null,
      ua: entry.ua || null,
      reason: entry.reason || null,
    };

    console.log('📜 Consent (server-side):', payload);

    const url = (process.env.CONSENT_LOG_WEBHOOK_URL || '').trim();
    if (url) {
      await axios.post(url, payload, { headers: { 'Content-Type': 'application/json' } });
    }
  } catch (err) {
    console.error('❌ Consent logging failed:', err.message || err);
  }
}

module.exports = { logConsent };