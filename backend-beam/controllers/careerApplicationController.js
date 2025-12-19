const { sendNotificationEmail } = require('../services/emailService');
const { addCareerApplicationToGoogleSheet } = require('../services/googleSheetsService');
const config = require('@config');

// Updated formatter with fallback values
const formatCareerApplicationText = (data) => {
  return `
CAREER APPLICATION

New Career Application:

Full Name: ${data.firstName || 'N/A'} ${data.lastName || 'N/A'}
Email: ${data.email || 'N/A'}
Phone: ${data.phone || 'N/A'}
Location: ${data.location || 'Unknown'}
Country: ${data.country || data.location || 'Unknown'}
Position: ${data.positionArea || data.position || 'Unspecified'}
Additional Info: ${data.additionalInfo || 'None'}
Terms Agreed: ${data.termsAgreed ? 'Yes' : 'No'}
Consent Given: ${data.consentGiven ? 'Yes' : 'No'}

Beam Wallet
`;
};

exports.handleCareerApplication = async (req, res) => {
  const formData = req.body;

  // Validation: require firstName, email, position, and agreement to terms
  const missingFields = [];

  if (!formData.firstName || !String(formData.firstName).trim()) missingFields.push('firstName');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email)) missingFields.push('email');

  const hasPosition = (
    (formData.positionArea && String(formData.positionArea).trim()) ||
    (formData.position && String(formData.position).trim())
  );
  if (!hasPosition) missingFields.push('position');

  // Check if terms and consent are agreed to
  if (!formData.termsAgreed) missingFields.push('termsAgreed');
  if (!formData.consentGiven) missingFields.push('consentGiven');

  if (missingFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Missing required information. Please fill out all required fields and agree to the terms.',
      missingFields,
    });
  }

  // Fast dev mode: respond immediately to avoid long external calls
  if (process.env.FAST_DEV === 'true') {
    return res.status(200).json({
      success: true,
      message: 'Application submitted successfully!',
      devFast: true,
    });
  }

  // Assign fallback values for optional fields
  formData.phone = formData.phone || 'N/A';
  formData.location = formData.location || 'Unknown';
  formData.country = formData.country || formData.location || 'Unknown';
  formData.position = formData.position || formData.positionArea || 'Unspecified';
  formData.additionalInfo = formData.additionalInfo || '';
  formData.positionArea = formData.positionArea || formData.position || 'Unspecified';
  formData.linkedin = formData.linkedin || 'Not provided';
  formData.portfolio = formData.portfolio || 'Not provided';
  formData.termsAgreed = formData.termsAgreed || false;
  formData.consentGiven = formData.consentGiven || false;

  try {
    const recipient = config.careerApplicationEmailTo;
    const subject = `New Career Application: ${formData.firstName} ${formData.lastName || ''} - ${formData.positionArea || formData.position || ''}`;
    const emailContent = formatCareerApplicationText(formData);

    await sendNotificationEmail(recipient, subject, emailContent);

    // Store career application data in Google Sheets
    try {
      const timestamp = new Date().toISOString();
      const values = [
        timestamp,
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.phone,
        formData.location,
        formData.country,
        formData.position,
        formData.positionArea,
        formData.linkedin,
        formData.portfolio,
        formData.additionalInfo,
        formData.termsAgreed ? 'Yes' : 'No',
        formData.consentGiven ? 'Yes' : 'No',
      ];
      
      await addCareerApplicationToGoogleSheet(values);
    } catch (sheetError) {
      console.error('Error storing career application in Google Sheets:', sheetError);
    }

    res.status(200).json({
      success: true,
      message: 'Application submitted successfully!'
    });

  } catch (error) {
    console.error('❌ Career application submission error:', error);
    res.status(500).json({
      success: false,
      message: 'There was a problem with your request. Please try again.'
    });
  }
};