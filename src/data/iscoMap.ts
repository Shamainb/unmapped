export type IscoEntry = {
  isco_code: string;
  isco_title: string;
  esco_tags: string[];
  frey_osborne_score: number;
  automation_risk: "Low" | "Medium" | "High" | "Very High";
  durable_skills: string[];
};

export const iscoMap: Record<string, IscoEntry> = {
  phone_repair: {
    isco_code: "7421",
    isco_title: "Electronics and Telecommunications Installers and Repairers",
    esco_tags: [
      "electronic equipment repair",
      "mobile device maintenance",
      "customer service",
      "fault diagnosis",
    ],
    frey_osborne_score: 0.56,
    automation_risk: "Medium",
    durable_skills: ["fault diagnosis", "customer communication", "hardware adaptation"],
  },
  basic_coding: {
    isco_code: "2512",
    isco_title: "Software Developers",
    esco_tags: ["programming", "problem solving", "web development", "logical thinking"],
    frey_osborne_score: 0.04,
    automation_risk: "Low",
    durable_skills: ["logical reasoning", "system design", "continuous learning"],
  },
  market_trading: {
    isco_code: "5220",
    isco_title: "Shop Salespersons",
    esco_tags: ["sales", "inventory management", "customer service", "cash handling"],
    frey_osborne_score: 0.92,
    automation_risk: "High",
    durable_skills: ["negotiation", "relationship building", "local market knowledge"],
  },
  farming: {
    isco_code: "6111",
    isco_title: "Field Crop and Vegetable Growers",
    esco_tags: ["crop cultivation", "land preparation", "harvest management"],
    frey_osborne_score: 0.54,
    automation_risk: "Medium",
    durable_skills: ["seasonal planning", "soil knowledge", "resource management"],
  },
  hairdressing: {
    isco_code: "5141",
    isco_title: "Hairdressers",
    esco_tags: ["hair styling", "customer relations", "creative design"],
    frey_osborne_score: 0.11,
    automation_risk: "Low",
    durable_skills: ["creative skill", "client trust", "tactile precision"],
  },
  teaching: {
    isco_code: "2330",
    isco_title: "Secondary Education Teachers",
    esco_tags: ["instruction", "curriculum planning", "mentoring"],
    frey_osborne_score: 0.008,
    automation_risk: "Low",
    durable_skills: ["human connection", "adaptive teaching", "mentorship"],
  },
  construction: {
    isco_code: "7112",
    isco_title: "Bricklayers and Related Workers",
    esco_tags: ["masonry", "construction techniques", "site safety"],
    frey_osborne_score: 0.88,
    automation_risk: "High",
    durable_skills: ["site coordination", "quality assessment", "team supervision"],
  },
  data_entry: {
    isco_code: "4132",
    isco_title: "Data Entry Clerks",
    esco_tags: ["data entry", "typing", "record keeping"],
    frey_osborne_score: 0.99,
    automation_risk: "Very High",
    durable_skills: ["accuracy", "organisation"],
  },
};
