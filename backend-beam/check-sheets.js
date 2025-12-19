const { google } = require('googleapis');
const path = require('path');
const fs = require('fs');

// Helper: Load service account credentials from env (JSON string, base64, or file path), or fallback file
const loadServiceAccountCredentials = () => {
  const envVar = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const fallbackPath = path.join(__dirname, './utils/newsletter-credentials.json');

  // Try environment variable first
  if (envVar && envVar.trim().length > 0) {
    let raw = envVar.trim();
    try {
      // Remove backticks, strip surrounding quotes, and convert escaped newlines
      raw = raw.replace(/`/g, '').replace(/\\n/g, '\n');
      if ((raw.startsWith("'") && raw.endsWith("'")) || (raw.startsWith('"') && raw.endsWith('"'))) {
        raw = raw.slice(1, -1);
      }
      // Heuristic: file path
      if (raw.endsWith('.json') || raw.startsWith('/') || raw.startsWith('./')) {
        const resolved = path.isAbsolute(raw) ? raw : path.join(process.cwd(), raw);
        if (!fs.existsSync(resolved)) {
          throw new Error(`Credentials file path provided in GOOGLE_SERVICE_ACCOUNT_JSON does not exist: ${resolved}`);
        }
        const fileContent = fs.readFileSync(resolved, 'utf8');
        const parsed = JSON.parse(fileContent);
        if (parsed.private_key && typeof parsed.private_key === 'string') {
          parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
        }
        console.log(`Using credentials from file path provided in env: ${resolved}`);
        return parsed;
      }

      // Try direct JSON parse
      const parsedJson = JSON.parse(raw);
      if (parsedJson.private_key && typeof parsedJson.private_key === 'string') {
        parsedJson.private_key = parsedJson.private_key.replace(/\\n/g, '\n');
      }
      console.log('Using GOOGLE_SERVICE_ACCOUNT_JSON (JSON string) from environment for Sheets auth');
      return parsedJson;
    } catch (jsonErr) {
      // Try base64 decode
      try {
        const decoded = Buffer.from(raw, 'base64').toString('utf8');
        const parsedB64 = JSON.parse(decoded);
        if (parsedB64.private_key && typeof parsedB64.private_key === 'string') {
          parsedB64.private_key = parsedB64.private_key.replace(/\\n/g, '\n');
        }
        console.log('Detected base64-encoded GOOGLE_SERVICE_ACCOUNT_JSON; decoded successfully');
        return parsedB64;
      } catch (b64Err) {
        console.error('Invalid GOOGLE_SERVICE_ACCOUNT_JSON provided in environment:', jsonErr.message);
      }
    }
  }

  // Fallback to bundled file
  if (!fs.existsSync(fallbackPath)) {
    throw new Error(`Credentials file not found at ${fallbackPath}. Provide GOOGLE_SERVICE_ACCOUNT_JSON or create the file.`);
  }
  const fileContent = fs.readFileSync(fallbackPath, 'utf8');
  const parsed = JSON.parse(fileContent);
  if (parsed.private_key && typeof parsed.private_key === 'string') {
    parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
  }
  console.log(`Using credentials file at ${fallbackPath} for Sheets auth`);
  return parsed;
};

async function checkSheets() {
  try {
    // Load credentials
    const credentials = loadServiceAccountCredentials();
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Spreadsheet ID
    const spreadsheetId = '1JNNj9gv3CSIlCkkthdbffmginbrd_cVQpcKCAzrQrc8';

    // Get spreadsheet metadata
    const meta = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: 'sheets.properties',
    });

    console.log('Available sheets in the spreadsheet:');
    meta.data.sheets.forEach((sheet, index) => {
      const title = sheet.properties.title;
      console.log(`${index + 1}. "${title}"`);
    });
  } catch (error) {
    console.error('Error checking sheets:', error.message || error);
  }
}

checkSheets();