const { addCareerApplicationToGoogleSheet } = require('./services/googleSheetsService');

async function testGoogleSheets() {
  try {
    console.log('Testing Google Sheets integration...');
    
    // Test data
    const testData = [
      new Date().toISOString(),
      'Test',
      'User',
      'abc@gmail.com',
      '+1234567890',
      'Test City',
      'Test Country',
      'Developer',
      'Backend',
      'linkedin.com/in/test',
      'portfolio.com/test',
      'This is a test submission'
    ];
    
    console.log('Sending test data to Google Sheets...');
    await addCareerApplicationToGoogleSheet(testData);
    console.log('✅ Test successful! Data should be in your Google Sheet.');
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testGoogleSheets();