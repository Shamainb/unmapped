export type WageData = {
  isco_code: string;
  sector: string;
  median_monthly_wage_ghs: number;
  median_monthly_wage_usd: number;
  employment_growth_pct: number;
  growth_period: string;
  formality: string;
  youth_share_pct: number;
};

export type Opportunity = {
  id: string;
  title: string;
  isco_codes: string[];
  type: string;
  wage_floor_ghs: number;
  wage_floor_usd: number;
  growth: string;
  description: string;
  training: string;
};

export const wages: WageData[] = [
  {
    isco_code: "7421",
    sector: "ICT & Electronics Repair",
    median_monthly_wage_ghs: 1240,
    median_monthly_wage_usd: 83,
    employment_growth_pct: 8.3,
    growth_period: "2019-2023",
    formality: "Mostly informal",
    youth_share_pct: 34,
  },
  {
    isco_code: "5220",
    sector: "Retail & Market Trade",
    median_monthly_wage_ghs: 780,
    median_monthly_wage_usd: 52,
    employment_growth_pct: 2.1,
    growth_period: "2019-2023",
    formality: "Informal",
    youth_share_pct: 41,
  },
  {
    isco_code: "2512",
    sector: "Technology & Software",
    median_monthly_wage_ghs: 3200,
    median_monthly_wage_usd: 214,
    employment_growth_pct: 22.7,
    growth_period: "2019-2023",
    formality: "Formal",
    youth_share_pct: 68,
  },
  {
    isco_code: "5141",
    sector: "Personal Services",
    median_monthly_wage_ghs: 950,
    median_monthly_wage_usd: 64,
    employment_growth_pct: 5.4,
    growth_period: "2019-2023",
    formality: "Informal",
    youth_share_pct: 55,
  },
];

export const opportunities: Opportunity[] = [
  {
    id: "gh-001",
    title: "Mobile Device Technician",
    isco_codes: ["7421"],
    type: "Self-employment",
    wage_floor_ghs: 1100,
    wage_floor_usd: 74,
    growth: "Growing",
    description: "Repair and maintain smartphones. High demand in urban areas.",
    training: "NVTI Mobile Phone Repair Certificate (3 months)",
  },
  {
    id: "gh-002",
    title: "Junior Web Developer",
    isco_codes: ["2512", "7421"],
    type: "Formal / Freelance",
    wage_floor_ghs: 2400,
    wage_floor_usd: 161,
    growth: "Fast growing",
    description: "Entry-level web development for local SMEs and startups.",
    training: "Amalitech, Accra Tech Hub (6 months)",
  },
  {
    id: "gh-003",
    title: "ICT Equipment Supplier",
    isco_codes: ["7421", "5220"],
    type: "Self-employment",
    wage_floor_ghs: 1500,
    wage_floor_usd: 101,
    growth: "Stable",
    description: "Source and resell phone accessories and refurbished devices.",
    training: "None required to start",
  },
];
