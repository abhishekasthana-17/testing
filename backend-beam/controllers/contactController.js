// Controller for contact form functionality
const { sendHtmlEmail } = require('../services/emailService');
const { addContactToGoogleSheet } = require('../services/googleSheetsService');
const { processTemplate } = require('../utils/templates');
const config = require('@config');

// Simple text formatter for contact form data
const formatContactText = (data) => {
  return `
CONTACT

Contact Form Submission:
Subject: ${data.subject || ''}
First Name: ${data.firstName || ''}
Last Name: ${data.lastName || ''}
Email: ${data.email || ''}

Message:
${data.message || ''}

Agreed to Terms: ${data.termsAgreed ? 'Yes' : 'No'}
<!-- Remove consent reference -->
<!-- Consent Given: ${data.consentGiven ? 'Yes' : 'No'} -->

Beam Wallet
`;
};

// Handle contact form submissions
// submitContactForm
async function submitContactForm(req, res) {
  try {
    const formData = req.body || {};
    console.log('📥 Incoming contact payload:', formData);

    // Defensive fallback for subject mapping
    const subjectMap = config.subjectToEmail || {};
    const subject = formData.subject || 'Contact Form';
    const destinationEmail = subjectMap[subject] || subjectMap['Support'] || 'suporte@beamwallet.com';
    console.log('📬 Resolved destination email:', destinationEmail);

    // Notification email to Beam team
    const emailData = {
      destination: { email: destinationEmail },
      subject: `New ${subject} Form Submission`,
      template: 'contact-notification.html'
    };
    const templateData = {
      name: `${formData.firstName || ''} ${formData.lastName || ''}`.trim(),
      email: formData.email,
      subject,
      message: formData.message,
      timestamp: new Date().toLocaleString()
    };
  
    // Do not override From: let emailService use config.postmark.fromEmail
    try { await sendHtmlEmail(emailData, templateData); } catch (e) { console.error('Team notification failed:', e.message); }
  
    // Confirmation email to user
    const confirmationData = {
      destination: { email: formData.email },
      subject: 'Thank you for contacting us',
      template: 'contact-confirmation.html'
    };
    const confirmationTemplateData = {
      name: formData.firstName || '',
      subject,
      message: formData.message
    };
  
    try { await sendHtmlEmail(confirmationData, confirmationTemplateData); } catch (e) { console.error('User confirmation failed:', e.message); }
    
    // Store Contact form data in Google Sheets
    try {
      const timestamp = new Date().toISOString();
      const values = [
        timestamp,
        formData.subject,
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.message,
        formData.termsAgreed ? 'Yes' : 'No',
        // Remove consent reference
        // formData.consentGiven ? 'Yes' : 'No',
        req.ip
      ];
      
      await addContactToGoogleSheet(values);
    } catch (sheetError) {
      console.error('Error storing Contact form data in Google Sheets:', sheetError);
    }
  
    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully!'
    });
  } catch (error) {
    console.error('❌ Error processing contact form:', error);
    return res.status(500).json({
      success: false,
      message: 'There was an error sending your message. Please try again.'
    });
  }
};

// Expose canonical /api/contact endpoint for auto-mounter
module.exports = {
  submitContactForm,
  handleContact: submitContactForm,
};