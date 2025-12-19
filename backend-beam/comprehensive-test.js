const { 
  addCareerApplicationToGoogleSheet,
  addLocalPartnerToGoogleSheet,
  addInvestorToGoogleSheet,
  addContactToGoogleSheet,
  // Remove consent reference
  // addConsentToGoogleSheet,
  addLsInstallationToGoogleSheet,
  addOsInstallationToGoogleSheet
} = require('./services/googleSheetsService');

async function testAllFunctions() {
  const timestamp = new Date().toISOString();
  
  try {
    // Test Career Application
    console.log('Testing Career Application...');
    await addCareerApplicationToGoogleSheet([
      timestamp, 'Career', 'Test', 'career@test.com', '123456789', 'Test City', 
      'Test Country', 'Developer', 'Backend', 'linkedin.com', 'portfolio.com', 'Test info'
    ]);
    console.log('✅ Career Application test passed');
    
    // Test Local Partner
    console.log('Testing Local Partner...');
    await addLocalPartnerToGoogleSheet([
      timestamp, 'LP', 'Test', 'lp@test.com', '123456789', 'Test Company', 
      'VAT123', '123 Test St', 'Apt 4', 'Test City', 'Test State', '12345', 'Test Country'
    ]);
    console.log('✅ Local Partner test passed');
    
    // Test Investor
    console.log('Testing Investor...');
    await addInvestorToGoogleSheet([
      timestamp, 'Investor', 'Test', 'investor@test.com', 'Test Country', '123456789', 
      'Test Company', 'CEO', 'www.test.com', '12345', 'VAT123', '10000', 'USD', 'Test message'
    ]);
    console.log('✅ Investor test passed');
    
    // Test Contact
    console.log('Testing Contact...');
    await addContactToGoogleSheet([
      timestamp, 'Support', 'Contact', 'Test', 'contact@test.com', 'Test message', 'Yes', 'Yes', '127.0.0.1'
    ]);
    console.log('✅ Contact test passed');
    
    // Remove consent test
    // Test Consent
    // console.log('Testing Consent...');
    // await addConsentToGoogleSheet([
    //   timestamp, 'User consented to terms', '127.0.0.1', 'Logged'
    // ]);
    // console.log('✅ Consent test passed');
    
    // Test LS Installation
    console.log('Testing LS Installation...');
    await addLsInstallationToGoogleSheet([
      timestamp, 'Test Company', 'VAT123', '123 Test St', '12345', '123456789', 
      'business@test.com', 'Test Store', 'Retail', 'Contact', 'Person', 'contact@test.com', 
      '987654321', 'Manager', 'public@test.com', '555555555', 'Test description', '5'
    ]);
    console.log('✅ LS Installation test passed');
    
    // Test OS Installation
    console.log('Testing OS Installation...');
    await addOsInstallationToGoogleSheet([
      'OS First Name', 'OS Last Name', 'OS Legal Name', 'VAT123', '987654321', 
      'os@test.com', '456 OS St', 'Suite 100', 'OS City', 'OS State', '67890', 'OS Country', 
      'OS Public Name', 'ospublic@test.com', '5551234567', 'Short desc', 'Long description', 
      'facebook.com/os', 'instagram.com/os', 'twitter.com/os', 'www.osstore.com', 'Shopify', 
      '3', 'OS Bank', 'IBAN123456789', 'SWIFT123', 'Yes'
    ]);
    console.log('✅ OS Installation test passed');
    
    console.log('\n🎉 All tests passed! Google Sheets integration is working correctly.');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testAllFunctions();