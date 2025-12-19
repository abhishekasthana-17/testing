#!/usr/bin/env bash
set -euo pipefail

# One-click webform integration tests
# Usage:
#   bash ./test-all.sh
#   API_BASE=https://secureapi.beamwallet.com/api bash ./test-all.sh
# Defaults to the production API unless API_BASE is provided.

API_BASE="${API_BASE:-https://secureapi.beamwallet.com/api}"
CURL_TIMEOUT="${CURL_TIMEOUT:-20}"

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

pass_count=0
fail_count=0

require() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo -e "${RED}Missing required tool: $1${NC}" >&2
    exit 1
  fi
}

require curl

echo "API base: $API_BASE"

post_json() {
  local path="$1"; shift
  local json="$1"; shift
  curl -sS -m "$CURL_TIMEOUT" -H "Content-Type: application/json" -X POST "$API_BASE$path" -d "$json" -w "\n%{http_code}"
}

print_pass() {
  echo -e "✔ ${GREEN}PASS${NC} - $1"
  pass_count=$((pass_count + 1))
}

print_fail() {
  local name="$1"; local http_code="$2"; local body="$3"
  echo -e "✖ ${RED}FAIL${NC} - $name (HTTP $http_code)"
  echo "  Response: $body"
  fail_count=$((fail_count + 1))
}

run_json_test() {
  local name="$1"; local path="$2"; local expected="$3"; local json="$4"
  local resp http_code body
  resp="$(post_json "$path" "$json")"
  http_code="${resp##*$'\n'}"
  body="${resp%$'\n'*}"
  if [[ "$http_code" == "200" && "$body" == *"$expected"* ]]; then
    print_pass "$name"
  else
    print_fail "$name" "$http_code" "$body"
  fi
}

run_json_test_with_fallback() {
  local name="$1"; local path1="${2:-}"; local path2="${3:-}"; local expected="$4"; local json="$5"
  local resp http_code body
  resp="$(post_json "$path1" "$json")"
  http_code="${resp##*$'\n'}"
  body="${resp%$'\n'*}"
  if [[ "$http_code" == "200" && "$body" == *"$expected"* ]]; then
    print_pass "$name ($path1)"
    return 0
  fi
  resp="$(post_json "$path2" "$json")"
  http_code="${resp##*$'\n'}"
  body="${resp%$'\n'*}"
  if [[ "$http_code" == "200" && "$body" == *"$expected"* ]]; then
    print_pass "$name ($path2)"
    return 0
  fi
  return 1
}

# Payloads
lp_json='{"firstName":"LP","lastName":"Test","email":"lp@test.com","phoneNumber":"1234567890","companyName":"Test Co","companyVAT":"VAT123","addressLine1":"123 Street","addressLine2":"Apt 4","city":"Test City","state":"TS","zipCode":"12345","country":"Testland","termsAgreed":true}'
tech_json='{"firstName":"Tech","lastName":"Partner","email":"tech@test.com","phoneNumber":"1112223333","companyName":"Tech Co","companyVAT":"VAT999","addressLine1":"456 Ave","addressLine2":"","city":"Tech City","state":"TC","zipCode":"67890","country":"Techland","termsAgreed":true}'
apply_json='{"firstName":"Career","lastName":"Test","email":"career@test.com","phone":"1234567890","location":"Test City","positionArea":"Developer","linkedin":"https://linkedin.com/in/test","portfolio":"https://example.com","additionalInfo":"Career sheets validation"}'
investor_json='{"firstName":"Investor","lastName":"Test","email":"investor@test.com","country":"Testland","phoneNumber":"2223334444","companyName":"Invest Co","role":"CEO","website":"https://invest.example.com","postalCode":"55555","vatNif":"VATINV","amountToInvest":"10000","currency":"USD","message":"Investor sheets validation"}'
contact_json='{"subject":"Support","firstName":"Contact","lastName":"Tester","email":"contact@test.com","message":"Contact sheets validation","termsAgreed":true}'
newsletter_json='{"email":"subscriber@test.com"}'
ls_json='{"companyName":"Local Store Co","vatNumber":"VATLS","address":"789 Blvd","zipCode":"77777","businessPhone":"3334445555","businessEmail":"biz@ls.com","storeName":"Local Store","businessSector":"Retail","contactName":"LS","contactLastName":"Installer","contactEmail":"ls@test.com","contactPhone":"3334445555","contactRole":"Manager","publicEmail":"public@ls.com","publicPhone":"3334440000","shortDescription":"Local store test","cashbackPercentage":"5"}'
os_json='{"responsiblePersonFirstName":"OS","responsiblePersonLastName":"Installer","legalName":"Online Store LLC","vatId":"VATOS","companyContactPhone":"4445556666","companyContactEmail":"os@test.com","addressLine1":"123 Online St","city":"Online City","zipCode":"99999","country":"Onlineland","publicName":"Online Store","publicEmail":"public@os.com","publicPhoneMobile":"444-555-6666","shortDescription":"Online store test","longDescription":"Long description","facebook":"https://facebook.com/os","instagram":"https://instagram.com/os","otherSocial":"https://social.example.com/os","storeWebsite":"https://store.example.com","onlineStorePlatform":"Shopify","cashbackPercentage":"10","bankName":"Bank","iban":"IBAN123","swiftCode":"SWIFT123","termsAgreed":true}'
help_json='{"firstName":"Help","lastName":"Tester","email":"help@test.com","category":"General","subject":"General","message":"Help center sheets validation"}'

# Tests
run_json_test "Local Partner" "/local-partner" "Local Partner application submitted successfully!" "$lp_json"
run_json_test "Technology Partnerships" "/technology-partnerships" "Technology Partnerships application submitted successfully!" "$tech_json"
run_json_test "Career Apply" "/apply" "Your application has been submitted successfully!" "$apply_json"
run_json_test "Investor" "/investor" "Form submitted successfully." "$investor_json"
run_json_test "Contact" "/contact" "Your message has been sent successfully!" "$contact_json"
run_json_test "Newsletter Subscribe" "/newsletter/subscribe" "Successfully subscribed to newsletter" "$newsletter_json"
run_json_test "LS Installation" "/installation" "Installation request submitted successfully!" "$ls_json"
run_json_test "OS Installation" "/os-installation" "OS Installation request submitted successfully!" "$os_json"
if ! run_json_test_with_fallback "Help Center" "/help-center" "/helpcenter" "Help Center request submitted successfully!" "$help_json"; then
  resp="$(post_json "/helpcenter/handleHelpCenterSubmission" "$help_json")"
  http_code="${resp##*$'\n'}"
  body="${resp%$'\n'*}"
  if [[ "$http_code" == "200" && "$body" == *"Help Center request submitted successfully!"* ]]; then
    print_pass "Help Center (/helpcenter/handleHelpCenterSubmission)"
  else
    resp="$(post_json "/webforms/help-center" "$help_json")"
    http_code="${resp##*$'\n'}"
    body="${resp%$'\n'*}"
    if [[ "$http_code" == "200" && "$body" == *"Help Center request submitted successfully!"* ]]; then
      print_pass "Help Center (/webforms/help-center)"
    else
      print_fail "Help Center (tried: /help-center /helpcenter /helpcenter/handleHelpCenterSubmission /webforms/help-center)" "$http_code" "$body"
    fi
  fi
fi

# Summary
echo
if [[ $fail_count -eq 0 ]]; then
  echo -e "${GREEN}All tests passed${NC} (${pass_count} passed, ${fail_count} failed)"
  exit 0
else
  echo -e "${YELLOW}Summary:${NC} ${pass_count} passed, ${fail_count} failed"
  exit 1
fi