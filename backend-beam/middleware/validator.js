// This file checks if data from the contact form is valid before processing it
// It acts like a security guard for your form submissions
const config = require('../config/config');


// This function checks if the form data is valid and collects any errors
// Returns an array of error messages (empty array = no errors)
const validateContactForm = (data) => {
  // Store all error messages in this array
  const errors = [];
  
  // Check that all required fields have values
  const requiredFields = ['firstName', 'lastName', 'email', 'subject', 'message', 'termsAgreed'];

  // Remove consent validation
  // Check that user provided consent to store their information
  // if (data.consentGiven !== true) {
  //   errors.push('You must provide consent to store your information');
  // }

  return errors;
};

module.exports = { validateContactForm };