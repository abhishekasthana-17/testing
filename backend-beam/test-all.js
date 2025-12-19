const { 
  addLsInstallationToGoogleSheet, 
  addOsInstallationToGoogleSheet,
  addHelpCenterToGoogleSheet
} = require('./services/googleSheetsService');

async function testAllFunctions() {
  const timestamp = new Date().toISOString();
  
  try {
    console.log('Testing LS Installation form...');
    await addLsInstallationToGoogleSheet([
      timestamp, 'Test Company', 'VAT123', '123 Test St', '12345', '123456789', 
      'business@test.com', 'Test Store', 'Retail', 'Contact', 'Person', 'contact@test.com', 
      '987654321', 'Manager', 'public@test.com', '555555555', 'Test description', '5'
    ]);
    console.log('✅ LS Installation form test passed');
  } catch (error) {
    console.error('❌ LS Installation form test failed:', error.message);
  }
  
  try {
    console.log('Testing OS Installation form...');
    await addOsInstallationToGoogleSheet([
      'OS First Name', 'OS Last Name', 'OS Legal Name', 'VAT123', '987654321', 
      'os@test.com', '456 OS St', 'Suite 100', 'OS City', 'OS State', '67890', 'OS Country', 
      'OS Public Name', 'ospublic@test.com', '5551234567', 'Short desc', 'Long description', 
      'facebook.com/os', 'instagram.com/os', 'twitter.com/os', 'www.osstore.com', 'Shopify', 
      '3', 'OS Bank', 'IBAN123456789', 'SWIFT123', 'Yes'
    ]);
    console.log('✅ OS Installation form test passed');
  } catch (error) {
    console.error('❌ OS Installation form test failed:', error.message);
  }
  
  try {
    console.log('Testing Help Center form...');
    await addHelpCenterToGoogleSheet([
      timestamp, 'Help', 'User', 'help@test.com', 'Technical Issue', 'Need assistance', 'Having trouble with the app'
    ]);
    console.log('✅ Help Center form test passed');
  } catch (error) {
    console.error('❌ Help Center form test failed:', error.message);
  }
}

testAllFunctions();