const { addInvestorToGoogleSheet } = require('./services/googleSheetsService');

async function testInvestorFunction() {
  const timestamp = new Date().toISOString();
  
  try {
    console.log('Testing Investor form...');
    await addInvestorToGoogleSheet([
      timestamp, 'Investor', 'Test', 'investor@test.com', 'Test Country', '123456789', 
      'Test Company', 'CEO', 'www.test.com', '12345', 'VAT123', '10000', 'USD', 'Test message'
    ]);
    console.log('✅ Investor form test passed');
  } catch (error) {
    console.error('❌ Investor form test failed:', error.message);
  }
}

testInvestorFunction();