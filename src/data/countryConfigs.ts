export type CountryConfig = {
  code: string;
  name: string;
  region: string;
  context: string;
  currency: string;
  currency_symbol: string;
  wage_source: string;
  education_levels: string[];
  informal_sectors: string[];
};

export const ghana: CountryConfig = {
  code: "gh",
  name: "Ghana",
  region: "Sub-Saharan Africa",
  context: "Urban informal economy",
  currency: "GHS",
  currency_symbol: "₵",
  wage_source: "ILO ILOSTAT 2022-2023",
  education_levels: [
    "No formal education",
    "Junior High School (BECE)",
    "Senior High School (WASSCE)",
    "TVET / Vocational Certificate",
    "Higher National Diploma",
    "Bachelor's Degree",
  ],
  informal_sectors: [
    "Phone/electronics repair",
    "Market trading",
    "Hairdressing/barbering",
    "Dressmaking/tailoring",
    "Construction/masonry",
    "Farming/agriculture",
    "Basic coding/tech",
    "Teaching/tutoring",
    "Food preparation/catering",
    "Driving/transport",
  ],
};

export const india: CountryConfig = {
  code: "in",
  name: "India",
  region: "South Asia",
  context: "Rural agricultural economy",
  currency: "INR",
  currency_symbol: "₹",
  wage_source: "ILO ILOSTAT / PLFS 2022-2023",
  education_levels: [
    "No formal education",
    "Primary (up to Class 5)",
    "Upper Primary (Class 6-8)",
    "Secondary (Class 9-10)",
    "Higher Secondary (Class 11-12)",
    "ITI / Vocational Diploma",
    "Bachelor's Degree",
  ],
  informal_sectors: [
    "Crop farming",
    "Animal husbandry",
    "Handicrafts/weaving",
    "Construction labour",
    "Domestic work",
    "Street vending",
    "Auto-rickshaw/transport",
    "Mobile repair",
    "Basic sewing/tailoring",
    "Community health work",
  ],
};

export const countryConfigs = { ghana, india };
