// Test script to simulate the apply form submission
const express = require('express');
const fileUpload = require('express-fileupload');

const app = express();
const port = 3002;

// Middleware to parse form data
app.use(fileUpload());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test endpoint to simulate the apply form submission
app.post('/api/apply', (req, res) => {
  console.log('Received request');
  console.log('Body:', req.body);
  console.log('Files:', req.files);
  
  // Simulate the validation logic from applyController.js
  const formData = req.body || {};
  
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
  
  console.log('Normalized data:', {
    firstName: formData.firstName,
    lastName: formData.lastName,
    email: formData.email,
    positionArea: formData.positionArea
  });

  // Relaxed validation: only require firstName, lastName, and email
  const requiredFields = ['firstName', 'lastName', 'email'];
  const missingFields = requiredFields.filter(field => {
    const value = formData[field];
    
    // Handle various cases where the field might be missing or empty
    if (value === undefined || value === null) {
      return true;
    }
    
    if (typeof value === 'string') {
      const trimmedValue = value.trim();
      return trimmedValue === '';
    }
    
    // For non-string values, convert to string and check
    const stringValue = String(value);
    const trimmedStringValue = stringValue.trim();
    return trimmedStringValue === '';
  });

  console.log('Missing fields:', missingFields);

  if (missingFields.length > 0) {
    return res.status(400).json({
      message: "Missing required information. Please fill out first name, last name, and email.",
      missingFields
    });
  }
  
  res.status(200).json({
    success: true,
    message: "Your application has been submitted successfully!"
  });
});

app.listen(port, () => {
  console.log(`Test server running at http://localhost:${port}`);
});