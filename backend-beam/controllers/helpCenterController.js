const { sendNotificationEmail } = require('../services/emailService');
const { addHelpCenterToGoogleSheet } = require('../services/googleSheetsService');
const config = require('@config');

// Simple text formatter for Help Center data
const formatHelpCenterText = (data) => {
  return `
HELP CENTER REQUEST

User Information:
Name: ${data.firstName || ''} ${data.lastName || ''}
Email: ${data.email || ''}
Phone: ${data.phone || 'Not provided'}

Issue Details:
Category: ${data.category || 'Not specified'}
Subject: ${data.subject || 'No subject'}
Priority: ${data.priority || 'Normal'}
Message: ${data.message || 'No message provided'}

Additional Information:
Browser: ${data.browser || 'Not specified'}
Operating System: ${data.os || 'Not specified'}
Device: ${data.device || 'Not specified'}

Beam Wallet
`;
};

// Handle Help Center form submissions
exports.handleHelpCenterSubmission = async (req, res) => {
  const formData = req.body;

  // Basic validation
  const requiredFields = ['firstName', 'lastName', 'email', 'category', 'subject', 'message'];
  
  // Filter out empty or undefined fields
  const missingFields = requiredFields.filter(field => 
    !formData[field] || !formData[field].trim()
  );

  if (missingFields.length > 0) {
    return res.status(400).json({ 
      success: false,
      message: 'Missing required information. Please fill out all required fields.',
      fields: missingFields
    });
  }

  try {
    // Send email notification
    const recipient = config.supportEmailTo || 'suporte@beamwallet.com';
    const subject = `Help Center Request: ${formData.subject}`;
    const emailContent = formatHelpCenterText(formData);

    await sendNotificationEmail(recipient, subject, emailContent);
    
    // Store Help Center request data in Google Sheets
    try {
      const timestamp = new Date().toISOString();
      const values = [
        timestamp,
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.category,
        formData.subject,
        formData.message
      ];
      
      await addHelpCenterToGoogleSheet(values);
    } catch (sheetError) {
      console.error('Error storing Help Center request in Google Sheets:', sheetError);
    }
    
    res.status(200).json({ 
      success: true,
      message: 'Help Center request submitted successfully!' 
    });

  } catch (error) {
    console.error('Help Center submission error:', error);
    res.status(500).json({ 
      success: false,
      message: 'There was a problem with your request. Please try again.' 
    });
  }
};