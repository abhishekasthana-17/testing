import React, { useState, useEffect } from "react";
import "./ApplyPage.module.css";
import Hero from "../components/Hero";
import styles from "./ApplyPage.module.css";
import Section from "../components/Section/Section";
import { Link } from "react-router-dom";
import { jobListings } from "../utils/careers";
import { apiUrl } from "../utils/api";

const API_URL = import.meta.env.VITE_API_URL;

const pageData = {
  section1: {
    title: "Interested in working at Beam?",
    subtitle: "BECOME ONE OF US",
    description:
      "We are always looking for the best talent in programming, design, marketing, business development, among others…",
  },
};

// ApplyPage component: update handleSubmit fetch URL
function ApplyPage() {
  // Set page title when component mounts
  useEffect(() => {
    document.title = "Careers Application - Beam Wallet";
  }, []);

  const urlParams = new URLSearchParams(window.location.search);
  const positionFromQuery = urlParams.get("position") || "";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    positionArea: positionFromQuery,
    linkedin: "",
    portfolio: "",
    additionalInfo: "",
    termsAgreed: false,
    consentGiven: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  // Frontend-only resume input (not sent to backend)
  const [cvFile, setCvFile] = useState(null);
  const [fileError, setFileError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    // Clear error when field is changed
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null,
      });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type !== "application/pdf") {
      setFileError("Only PDF files are allowed");
      e.target.value = ""; // reset input
      setCvFile(null);
      return;
    }
    setFileError(null);
    setCvFile(file || null); // stored locally only; not uploaded
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = "Valid email is required";
    }

    if (!formData.positionArea || !formData.positionArea.trim()) {
      newErrors.positionArea = "Position is required";
    }

    // Checkboxes must be ticked
    if (!formData.termsAgreed) {
      newErrors.termsAgreed = "You must agree to the Terms and Conditions";
    }
    if (!formData.consentGiven) {
      newErrors.consentGiven = "You must consent to data storage";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Require resume selection before submission
    if (!cvFile) {
      setFileError("Resume is required");
      return;
    }
    if (fileError) {
      return;
    }

    if (validateForm()) {
      setIsSubmitting(true);

      try {
        const response = await fetch(apiUrl('/careerapplication'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
          setSubmitSuccess(true);
          setFormData({
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            location: "",
            positionArea: "",
            additionalInfo: "",
            termsAgreed: false,
            consentGiven: false,
            linkedin: "",
            portfolio: "",
          });
          setCvFile(null);
          setCoverLetterFile(null);
        } else {
          setSubmitError(
            data.message || "Failed to submit the form. Please try again."
          );
        }
      } catch (error) {
        console.error("Error submitting form:", error);
        setSubmitError("Network error. Please try again later.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <>
      <Hero
        title="Careers Application"
        backgroundColor={styles.pinkBackground}
      />
      <Section
        title={pageData.section1.title}
        subtitle={pageData.section1.subtitle}
        description={pageData.section1.description}
      />

      <div className={styles.formContainer}>
        {submitSuccess ? (
          <div className={styles.successMessage}>
            <h3>Thank you for your application!</h3>
            <p>
              We've received your information and will review your application
              soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.applicationForm}>
            {submitError && (
              <div className={styles.errorMessage}>
                <p>{submitError}</p>
              </div>
            )}

            {/* Resume uploads are no longer required; removed file error block */}

            {/* First Name */}
            <div className={styles.formGroup}>
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? styles.errorInput : ""}
              />
              {errors.firstName && (
                <span className={styles.errorText}>{errors.firstName}</span>
              )}
            </div>

            {/* Last Name (optional) */}
            <div className={styles.formGroup}>
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? styles.errorInput : ""}
              />
              {errors.email && (
                <span className={styles.errorText}>{errors.email}</span>
              )}
            </div>

            {/* Phone (optional) */}
            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {/* Location (optional) */}
            <div className={styles.formGroup}>
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            {/* Position Area */}
            <div className={styles.formGroup}>
              <label htmlFor="positionArea">Position</label>
              <select
                id="positionArea"
                name="positionArea"
                value={formData.positionArea}
                onChange={handleChange}
                className={errors.positionArea ? styles.errorInput : styles.selectInput}
              >
                <option value="">Select a position</option>
                {jobListings.map((j) => (
                  <option key={j.id} value={j.title}>{j.title}</option>
                ))}
              </select>
              {errors.positionArea && (
                <span className={styles.errorText}>{errors.positionArea}</span>
              )}
            </div>

            {/* LinkedIn and Portfolio */}
            <div className={styles.formGroup}>
              <label htmlFor="linkedin">LinkedIn</label>
              <input
                type="url"
                id="linkedin"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="portfolio">Portfolio (optional)</label>
              <input
                type="url"
                id="portfolio"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
              />
            </div>

            {/* CV Upload (frontend only; not sent to backend) */}
            <div className={styles.formGroup}>
              <label htmlFor="cv">Resume (PDF only)</label>
              <input
                type="file"
                id="cv"
                name="cv"
                accept=".pdf"
                onChange={handleFileChange}
                className={styles.fileInput}
              />
              {fileError && (
                <span className={styles.errorText}>{fileError}</span>
              )}
            </div>

            {/* Cover Letter Upload intentionally omitted */}

            {/* Additional Info */}
            <div className={styles.formGroup}>
              <label htmlFor="additionalInfo">
                Additional information for the recruiter (optional)
              </label>
              <textarea
                id="additionalInfo"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows="6"
              />
            </div>

            {/* Terms and Consent Checkboxes (optional, not validated) */}
            <div className={styles.checkboxGroup}>
              <div className={styles.checkbox}>
                <input
                  type="checkbox"
                  id="termsAgreed"
                  name="termsAgreed"
                  checked={formData.termsAgreed}
                  onChange={handleChange}
                />
                <label htmlFor="termsAgreed">
                  I have read and agree to the {" "}
                  <Link to="/terms-and-conditions" className={styles.link}>
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy-policy" className={styles.link}>
                    Privacy Policy
                  </Link>
                </label>
              </div>
              {errors.termsAgreed && (
                <span className={styles.errorText}>{errors.termsAgreed}</span>
              )}

              <div className={styles.checkbox}>
                <input
                  type="checkbox"
                  id="consentGiven"
                  name="consentGiven"
                  checked={formData.consentGiven}
                  onChange={handleChange}
                />
                <label htmlFor="consentGiven">
                  I consent to have this website store my submitted information
                  so they can respond to my inquiry
                </label>
              </div>
              {errors.consentGiven && (
                <span className={styles.errorText}>{errors.consentGiven}</span>
              )}
            </div>

            {/* Instruction Note */}
            <div className={styles.instructionNote}>
              <p>Make sure you email your application to <a href="mailto:hr@beamwallet.com">hr@beamwallet.com</a> right after submitting, your submission won't be considered without it.</p>
            </div>

            {/* Submit Button */}
            <div className={styles.formActions}>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={
                  isSubmitting ||
                  !formData.termsAgreed ||
                  !formData.consentGiven ||
                  !cvFile ||
                  !!fileError
                }
              >
                {isSubmitting ? "Submitting..." : "Submit Form"}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
};

export default ApplyPage;

// Remove cv and coverLetter inputs from JSX
