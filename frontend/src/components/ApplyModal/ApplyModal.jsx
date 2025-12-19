import React, { useState } from "react";
import styles from "./ApplyModal.module.css";
import { apiUrl } from "../../utils/api";

// ApplyModal component: add API_URL and switch to absolute API path
const ApplyModal = ({ isOpen, onClose, jobTitle = "" }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  // Frontend-only resume input (not sent to backend)
  const [message, setMessage] = useState("");
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [consentGiven, setConsentGiven] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [cvSelected, setCvSelected] = useState(false);
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      e.target.value = ""; // reset input
      setCvSelected(false);
      return;
    }
    // Do not store or upload the file; UI-only
    setError("");
    setCvSelected(!!file);
  };

  if (!isOpen) return null;

  const validate = () => {
    setError("");
    if (!fullName.trim()) return setError("Full name is required"), false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Valid email is required"), false;
    if (!cvSelected) return setError("Resume is required"), false;
    // Terms and consent are now mandatory
    if (!termsAgreed) return setError("You must agree to the Terms and Conditions"), false;
    if (!consentGiven) return setError("You must consent to data storage"), false;
    return true;
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setSuccess("");
  
    try {
      const [firstName, ...rest] = fullName.trim().split(" ");
      const lastName = rest.join(" ");
      const payload = {
        firstName,
        lastName,
        email,
        positionArea: jobTitle,
        additionalInfo: message,
      };
  
      const res = await fetch(apiUrl('/careerapplication'), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Submission failed");
  
      setSuccess("Application submitted successfully.");
      setFullName("");
      setEmail("");
      setMessage("");
      setTermsAgreed(false);
      setConsentGiven(false);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true">
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ×
        </button>
        <h2 className={styles.title}>Apply Now</h2>
        {jobTitle ? <p className={styles.subtitle}>Position: {jobTitle}</p> : null}
        {error ? <div className={styles.error}>{error}</div> : null}
        {success ? <div className={styles.success}>{success}</div> : null}
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>
            Full Name *
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={styles.input}
              placeholder="Your full name"
              required
            />
          </label>
          <label className={styles.label}>
            Email *
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
              placeholder="you@example.com"
              required
            />
          </label>
          <label className={styles.label}>
            Resume *
            <input
              type="file"
              onChange={handleFileChange}
              className={styles.input}
              accept=".pdf"
            />
          </label>
          <label className={styles.label}>
            Message (optional)
            <textarea
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={styles.textarea}
              placeholder="Write a short note for the recruiter"
            />
          </label>
          
          {/* Terms and Consent - Now mandatory */}
          <div className={styles.checkboxGroup}>
            <div className={styles.checkbox}>
              <input
                type="checkbox"
                id="termsAgreed"
                checked={termsAgreed}
                onChange={(e) => setTermsAgreed(e.target.checked)}
              />
              <label htmlFor="termsAgreed">
                I have read and agree to the Terms and Conditions and Privacy Policy *
              </label>
            </div>
            
            <div className={styles.checkbox}>
              <input
                type="checkbox"
                id="consentGiven"
                checked={consentGiven}
                onChange={(e) => setConsentGiven(e.target.checked)}
              />
              <label htmlFor="consentGiven">
                I consent to have this website store my submitted information so they can respond to my inquiry *
              </label>
            </div>
          </div>
          
          {/* Instruction Note */}
          <div className={styles.instructionNote}>
            <p><strong>Important:</strong> Make sure you email your application to <a href="mailto:hr@beamwallet.com">hr@beamwallet.com</a> right after submitting, your submission won't be considered without it.</p>
          </div>
          
          <button type="submit" className={styles.submitBtn} disabled={submitting || !cvSelected}>
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyModal;


