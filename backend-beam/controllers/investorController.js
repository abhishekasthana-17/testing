const { sendNotificationEmail } = require("../services/emailService");
const { addInvestorToGoogleSheet } = require("../services/googleSheetsService");
const config = require("@config");

const formatInvestorText = (data) => {
  return `
  New Investor Form Submission

  Personal Information:
    First Name: ${data.firstName || ""}
    Last Name: ${data.lastName || ""}
    Email: ${data.email || ""}
    Country: ${data.country || ""}
    Phone Number: ${data.phoneNumber || ""}

  Company Information:
    Company Name: ${data.companyName || ""}
    Role: ${data.role || ""}
    Website: ${data.website || "N/A"}
    Postal Code: ${data.postalCode || "N/A"}
    VAT/NIF Number: ${data.vatNif || "N/A"}

  Investment Details:
    Amount to Invest: ${data.amountToInvest || ""}
    Currency: ${data.currency || ""}

  Message:
    ${data.message || ""}
  `;
};

exports.handleInvestorForm = async (req, res) => {
  const formData = req.body || {};

  // ✅ Only enforce truly required fields
  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "country",
    "amountToInvest",
    "currency",
    "message"
  ];

  const missingFields = requiredFields.filter(
    (field) =>
      !formData[field] ||
      (typeof formData[field] === "string" && !formData[field].trim())
  );

  if (missingFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Missing required fields: ${missingFields.join(", ")}`,
    });
  }

  // ✅ Construct email body
  const emailContent = formatInvestorText(formData);
  const recipient = config.investorEmailTo || "investidores@beamwallet.com";
  const subject = `New Investor Inquiry: ${formData.companyName || formData.email}`;

  try {
    await sendNotificationEmail(recipient, subject, emailContent);
    
    // Store Investor application data in Google Sheets
    try {
      const timestamp = new Date().toISOString();
      const values = [
        timestamp,
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.country,
        formData.phoneNumber,
        formData.companyName,
        formData.role,
        formData.website,
        formData.postalCode,
        formData.vatNif,
        formData.amountToInvest,
        formData.currency,
        formData.message
      ];
      
      await addInvestorToGoogleSheet(values);
    } catch (sheetError) {
      console.error('Error storing Investor application in Google Sheets:', sheetError);
    }

    res.status(200).json({
      success: true,
      message: "Form submitted successfully.",
    });
  } catch (error) {
    console.error("Failed to send investor form email via emailService:", error);
    res.status(500).json({
      success: false,
      message: "Failed to submit form due to a server error.",
    });
  }
};