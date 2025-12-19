const { addContactToGoogleSheet } = require('./services/googleSheetsService');

async function testSingleFunction() {
  const timestamp = new Date().toISOString();
  
  try {
    console.log('Testing Contact form...');
    await addContactToGoogleSheet([
      timestamp, 'Support', 'Contact', 'Test', 'contact@test.com', 'Test message', 'Yes', 'Yes', '127.0.0.1'
    ]);
    console.log('✅ Contact form test passed');
  } catch (error) {
    console.error('❌ Contact form test failed:', error.message);
  }
}

testSingleFunction();