export const codeToFlag = (code) => {
  const cc = (code || "").toUpperCase();
  return cc.replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
};

const baseCountries = [
  { value: "argentina", label: "Argentina", code: "AR" },
  { value: "australia", label: "Australia", code: "AU" },
  { value: "austria", label: "Austria", code: "AT" },
  { value: "bangladesh", label: "Bangladesh", code: "BD" },
  { value: "belgium", label: "Belgium", code: "BE" },
  { value: "brazil", label: "Brazil", code: "BR" },
  { value: "canada", label: "Canada", code: "CA" },
  { value: "chile", label: "Chile", code: "CL" },
  { value: "china", label: "China", code: "CN" },
  { value: "colombia", label: "Colombia", code: "CO" },
  { value: "czech-republic", label: "Czech Republic", code: "CZ" },
  { value: "denmark", label: "Denmark", code: "DK" },
  { value: "egypt", label: "Egypt", code: "EG" },
  { value: "estonia", label: "Estonia", code: "EE" },
  { value: "finland", label: "Finland", code: "FI" },
  { value: "france", label: "France", code: "FR" },
  { value: "germany", label: "Germany", code: "DE" },
  { value: "greece", label: "Greece", code: "GR" },
  { value: "hong-kong", label: "Hong Kong", code: "HK" },
  { value: "hungary", label: "Hungary", code: "HU" },
  { value: "iceland", label: "Iceland", code: "IS" },
  { value: "india", label: "India", code: "IN" },
  { value: "indonesia", label: "Indonesia", code: "ID" },
  { value: "ireland", label: "Ireland", code: "IE" },
  { value: "israel", label: "Israel", code: "IL" },
  { value: "italy", label: "Italy", code: "IT" },
  { value: "japan", label: "Japan", code: "JP" },
  { value: "kenya", label: "Kenya", code: "KE" },
  { value: "latvia", label: "Latvia", code: "LV" },
  { value: "lithuania", label: "Lithuania", code: "LT" },
  { value: "luxembourg", label: "Luxembourg", code: "LU" },
  { value: "malaysia", label: "Malaysia", code: "MY" },
  { value: "mexico", label: "Mexico", code: "MX" },
  { value: "morocco", label: "Morocco", code: "MA" },
  { value: "netherlands", label: "Netherlands", code: "NL" },
  { value: "new-zealand", label: "New Zealand", code: "NZ" },
  { value: "nigeria", label: "Nigeria", code: "NG" },
  { value: "norway", label: "Norway", code: "NO" },
  { value: "pakistan", label: "Pakistan", code: "PK" },
  { value: "peru", label: "Peru", code: "PE" },
  { value: "philippines", label: "Philippines", code: "PH" },
  { value: "poland", label: "Poland", code: "PL" },
  { value: "portugal", label: "Portugal", code: "PT" },
  { value: "qatar", label: "Qatar", code: "QA" },
  { value: "romania", label: "Romania", code: "RO" },
  { value: "russia", label: "Russia", code: "RU" },
  { value: "saudi-arabia", label: "Saudi Arabia", code: "SA" },
  { value: "serbia", label: "Serbia", code: "RS" },
  { value: "singapore", label: "Singapore", code: "SG" },
  { value: "slovakia", label: "Slovakia", code: "SK" },
  { value: "slovenia", label: "Slovenia", code: "SI" },
  { value: "south-africa", label: "South Africa", code: "ZA" },
  { value: "south-korea", label: "South Korea", code: "KR" },
  { value: "spain", label: "Spain", code: "ES" },
  { value: "sweden", label: "Sweden", code: "SE" },
  { value: "switzerland", label: "Switzerland", code: "CH" },
  { value: "taiwan", label: "Taiwan", code: "TW" },
  { value: "thailand", label: "Thailand", code: "TH" },
  { value: "tunisia", label: "Tunisia", code: "TN" },
  { value: "turkey", label: "Turkey", code: "TR" },
  { value: "ukraine", label: "Ukraine", code: "UA" },
  { value: "united-arab-emirates", label: "United Arab Emirates", code: "AE" },
  { value: "united-kingdom", label: "United Kingdom", code: "GB" },
  { value: "united-states", label: "United States", code: "US" },
  { value: "uruguay", label: "Uruguay", code: "UY" },
  { value: "vietnam", label: "Vietnam", code: "VN" }
];

export const countries = baseCountries.map((c) => ({ ...c, flag: codeToFlag(c.code) }));

// Returns country list with labels localized for the provided locale using Intl.DisplayNames
// Fallbacks to existing English labels when Intl or locale support is unavailable
export const getCountries = (locale = "en") => {
  try {
    const displayNames = new Intl.DisplayNames([locale], { type: "region" });
    return baseCountries.map((c) => ({
      ...c,
      label: displayNames.of(c.code) || c.label,
      flag: codeToFlag(c.code),
    }));
  } catch (e) {
    return countries;
  }
};
