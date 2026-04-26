import { iscoMap, type IscoEntry } from "@/data/iscoMap";

const KEYWORD_RULES: Array<{ keywords: string[]; key: keyof typeof iscoMap }> = [
  { keywords: ["phone", "repair", "electronics"], key: "phone_repair" },
  { keywords: ["coding", "tech", "software"], key: "basic_coding" },
  { keywords: ["trading", "market", "sales"], key: "market_trading" },
  { keywords: ["farming", "agriculture", "crop"], key: "farming" },
  { keywords: ["hair", "barber"], key: "hairdressing" },
  { keywords: ["teaching", "tutoring"], key: "teaching" },
  { keywords: ["construction", "masonry"], key: "construction" },
];

export function mapToISCO(informalExperience: string[]): IscoEntry {
  const haystack = informalExperience.join(" ").toLowerCase();
  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return iscoMap[rule.key];
    }
  }
  return iscoMap.market_trading;
}

export function generateDigitalID(countryCode: string): string {
  const country = countryCode.toUpperCase();
  const digits = Math.floor(1000 + Math.random() * 9000);
  const letters = Array.from({ length: 2 }, () =>
    String.fromCharCode(65 + Math.floor(Math.random() * 26)),
  ).join("");
  return `UMP-${country}-${digits}-${letters}`;
}
