// Map CountrySelect values to language locales
// Extend this map as needed
export const countryToLocale = {
  argentina: "es",
  mexico: "es",
  spain: "es",
  chile: "es",
  colombia: "es",
  peru: "es",
  uruguay: "es",
  "united-states": "en",
  "united-kingdom": "en",
  australia: "en",
  ireland: "en",
  canada: "en",
  brazil: "pt",
  portugal: "pt",
  france: "fr",
  germany: "de",
  italy: "it",
  "united-arab-emirates": "ar",
  egypt: "ar",
  qatar: "ar",
  "saudi-arabia": "ar",
};

export function inferLocaleFromCountry(countryValue) {
  return countryToLocale[countryValue] || "en";
}