// Top-level imports
import React, { useState, useEffect } from "react";
import "./ConsentBanner.css";
import { apiUrl } from "../../utils/api";

const CONSENT_LOG_DISABLED = ["1", "true", "yes"].includes(String(import.meta.env.VITE_DISABLE_CONSENT_LOG || "").toLowerCase());

function ConsentBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleConsent = async (consentValue) => {
    localStorage.setItem("cookie_consent", consentValue);
    setShowBanner(false);

    // Update Google Consent Mode status
    const consentState = consentValue === "accepted" ? "granted" : "denied";
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "update_consent",
      analytics_storage: consentState,
      ad_storage: consentState,
      functionality_storage: consentState,
      security_storage: consentState,
    });

    const payload = {
      consentGiven: consentValue === "accepted",
      category: "cookie_banner",
      page: window.location?.pathname || "/",
      timestamp: new Date().toISOString(),
    };

    try {
      if (CONSENT_LOG_DISABLED) {
        return;
      }
      // Allow override for testing from Vercel or webhook collector
      const consentOverride = (import.meta.env.VITE_CONSENT_LOG_URL || '').trim();
      const endpoint = consentOverride ? consentOverride.replace(/\/+$/, '') : apiUrl('/log-consent');

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to log consent");
      }
    } catch (error) {
      if (import.meta.env.DEV) {
        console.debug("Consent logging (cookie banner) failed:", error?.message || error);
      }
    }
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="consent-overlay">
      <div className="consent-modal">
        <p>
          We use cookies to improve your experience and for analytical purposes.
          Do you accept?
        </p>
        <div className="consent-actions">
          <button
            onClick={() => handleConsent("declined")}
            className="decline-btn"
          >
            Decline
          </button>
          <button
            onClick={() => handleConsent("accepted")}
            className="accept-btn"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConsentBanner;
