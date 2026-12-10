// ISO 3166-1 alpha-2 codes for every country that has hosted an F1 circuit,
// keyed by the country name the F1 API uses.
const countryCodes: Record<string, string> = {
  Argentina: "ar",
  Australia: "au",
  Austria: "at",
  Azerbaijan: "az",
  Bahrain: "bh",
  Belgium: "be",
  Brazil: "br",
  Canada: "ca",
  China: "cn",
  France: "fr",
  Germany: "de",
  Hungary: "hu",
  India: "in",
  Italy: "it",
  Japan: "jp",
  Korea: "kr",
  Malaysia: "my",
  Mexico: "mx",
  Monaco: "mc",
  Morocco: "ma",
  Netherlands: "nl",
  Portugal: "pt",
  Qatar: "qa",
  Russia: "ru",
  "Saudi Arabia": "sa",
  Singapore: "sg",
  "South Africa": "za",
  Spain: "es",
  Sweden: "se",
  Switzerland: "ch",
  Turkey: "tr",
  UAE: "ae",
  UK: "gb",
  USA: "us",
};

/** Flag image URL for an F1 API country name, or "" if the country is unknown. */
export const getFlagUrl = (country: string | undefined): string => {
  const code = country ? countryCodes[country] : undefined;
  return code ? `https://flagcdn.com/${code}.svg` : "";
};
