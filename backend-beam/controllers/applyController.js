const { sendNotificationEmail } = require("../services/emailService");
const { addCareerApplicationToGoogleSheet } = require("../services/googleSheetsService");
const config = require("../config/config");

const formatApplyText = (data) => {
  return `
NEW CAREER APPLICATION SUBMISSION

==================================
APPLICANT INFORMATION
==================================

Name: ${data.firstName || ""}
Email: ${data.email || ""}
Phone: ${data.phone || ""}
Location: ${data.location || ""}

POSITION DETAILS:
Position Applied For: ${data.positionArea || data.position || "Not provided"}

PROFESSIONAL LINKS:
LinkedIn Profile: ${data.linkedin || "Not provided"}
Portfolio: ${data.portfolio || "Not provided"}

ADDITIONAL INFORMATION:
${data.additionalInfo || "No additional information provided"}

==================================
NOTE:
==================================
CV and Cover Letter uploads are optional and not stored by backend.

==================================
Submitted via Beam Wallet Career Portal
Timestamp: ${new Date().toLocaleString()}
==================================
`;
};

exports.handleApplySubmission = async (req, res) => {
  try {
    console.log('📥 ApplySubmission content-type:', req.headers['content-type']);
    console.log('📥 ApplySubmission body keys:', Object.keys(req.body || {}));
    console.log('📥 ApplySubmission files keys:', req.files ? Object.keys(req.files) : []);
    const formData = req.body || {};
    // Files are optional and ignored by backend; no attachments
    const attachments = [];

    // Normalize and assign fallback values
    formData.firstName = formData.firstName?.trim() || "";
    formData.lastName = formData.lastName?.trim() || "";
    formData.email = formData.email?.trim() || "";
    formData.phone = formData.phone?.trim() || "N/A";
    formData.location = formData.location?.trim() || "Unknown";
    formData.positionArea = formData.positionArea || formData.position || "Unspecified";
    formData.linkedin = formData.linkedin || "Not provided";
    formData.portfolio = formData.portfolio || "Not provided";
    formData.additionalInfo = formData.additionalInfo || "";
    formData.country = formData.country || formData.location || "Unknown";

    // Validation: require firstName, email, and position (positionArea or position)
    const missingFields = [];

    if (!formData.firstName || !formData.firstName.trim()) missingFields.push("firstName");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRegex.test(formData.email)) missingFields.push("email");

    const hasPosition = (
      (formData.positionArea && String(formData.positionArea).trim()) ||
      (formData.position && String(formData.position).trim())
    );
    if (!hasPosition) missingFields.push("position");

    if (missingFields.length > 0) {
      return res.status(400).json({
        message: "Missing required information. Please fill out first name, email, and position.",
        missingFields,
      });
    }

    // Fast dev mode: respond immediately to avoid long external calls
    if (process.env.FAST_DEV === 'true') {
      return res.status(200).json({
        success: true,
        message: "Your application has been submitted successfully!",
        devFast: true,
      });
    }

    // Explicitly ignore any files sent
    formData.cvFile = false;
    formData.coverLetterFile = false;

    const recipient = config.applicationEmailTo;
    const subject = `New Career Application: ${formData.firstName} ${formData.lastName || ''} - ${formData.positionArea || formData.position || ''}`;
    const emailContent = formatApplyText(formData);

    await sendNotificationEmail(recipient, subject, emailContent, attachments);

    try {
      // Store career application data in Google Sheets
      const timestamp = new Date().toISOString();
      const values = [
        timestamp,
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.phone,
        formData.location,
        formData.country,
        formData.position || formData.positionArea,
        formData.positionArea,
        formData.linkedin,
        formData.portfolio,
        formData.additionalInfo,
      ];

      await addCareerApplicationToGoogleSheet(values);
    } catch (e) {
      console.error("Error storing career application in Google Sheets:", e);
    }

    res.status(200).json({
      success: true,
      message: "Your application has been submitted successfully!",
    });
  } catch (error) {
    console.error("Application submission error:", error);
    res.status(500).json({
      success: false,
      message: "There was a problem submitting your application. Please try again later.",
    });
  }
};