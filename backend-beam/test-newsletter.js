// Test script to verify newsletter controller fix
const { addNewsletterToGoogleSheet } = require('./services/googleSheetsService');

console.log('Testing newsletter service import...');

// Test if the function exists
if (typeof addNewsletterToGoogleSheet === 'function') {
  console.log('✅ addNewsletterToGoogleSheet function is available');
} else {
  console.log('❌ addNewsletterToGoogleSheet function is NOT available');
}

// Test the original problematic import
try {
  const { addRowToGoogleSheet } = require('./services/googleSheetsService');
  if (typeof addRowToGoogleSheet === 'function') {
    console.log('✅ addRowToGoogleSheet function is available');
  } else {
    console.log('❌ addRowToGoogleSheet function is NOT available');
  }
} catch (error) {
  console.log('❌ Error importing addRowToGoogleSheet:', error.message);
}