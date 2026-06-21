export const SITE = {
  name: "Farm Minerals",
  tagline: "Fertilizer, Reinvented.",
  description:
    "Carbon-capsule technology that delivers nutrients with zero waste and zero emissions.",
  url: "https://farmminerals.com",
} as const;

export const NAV_LINKS = [
  { label: "Technology", href: "#technology" },
  { label: "Products", href: "#products" },
  { label: "Impact", href: "#impact" },
  { label: "Stories", href: "#stories" },
  { label: "Insights", href: "#insights" },
] as const;

export const PRODUCTS = [
  {
    id: "croptab",
    name: "CropTab™ NPK",
    tagline: "Macronutrient precision",
    description:
      "High-performance macronutrient fertilizers powered by zero-emission carbon capsule technology.",
    color: "#C4A574",
  },
  {
    id: "nutripeak",
    name: "NutriPeak™",
    tagline: "Micronutrient balance",
    description:
      "Targeted micronutrient delivery that reaches plant cells directly — less waste, more yield.",
    color: "#5C7A6B",
  },
  {
    id: "elevatefeed",
    name: "ElevateFeed™",
    tagline: "Livestock nutrition",
    description:
      "Smart nutrition for livestock. Boosts animal health and farm productivity — clean and effective.",
    color: "#8B7355",
  },
] as const;

export const STATS = [
  { value: 35, suffix: "+", label: "Years since last major fertilizer innovation" },
  { value: 0, suffix: "", label: "Emissions at production — clean from the start" },
  { value: 98, suffix: "%", label: "Nutrient delivery efficiency in field trials" },
  { value: 12, suffix: "K+", label: "Acres under early access programs" },
] as const;

export const FEATURES = [
  {
    title: "Carbon Capsule Core",
    description:
      "Precision-engineered capsules deliver nutrients directly into plant cells, eliminating runoff and waste.",
    icon: "◆",
  },
  {
    title: "Zero-Emission Production",
    description:
      "Made clean from the start — lower your footprint without buying carbon credits or compliance fees.",
    icon: "○",
  },
  {
    title: "Field-Proven Results",
    description:
      "Measurable efficiency backed by agronomists, researchers, and real-world acreage data.",
    icon: "▣",
  },
  {
    title: "Holistic Agriculture",
    description:
      "One unified system spanning soil, crops, livestock, and people — interconnected by design.",
    icon: "◎",
  },
  {
    title: "Progressive Science",
    description:
      "Complex technology explained through progressive disclosure — clarity without oversimplification.",
    icon: "◇",
  },
  {
    title: "Enterprise Ready",
    description:
      "Scalable supply, dedicated agronomy support, and transparent reporting for modern operations.",
    icon: "□",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "CropTab changed how we think about nutrient application. Less product, better stands, and the data backs it up.",
    author: "Sarah Mitchell",
    role: "Operations Director, Heartland Ag Cooperative",
  },
  {
    quote:
      "Finally, a fertilizer company that speaks to farmers in results — not promises. The efficiency gains are real.",
    author: "James Okonkwo",
    role: "Lead Agronomist, Prairie Fields Research",
  },
  {
    quote:
      "Our livestock program with ElevateFeed showed measurable health improvements within the first season.",
    author: "Elena Vasquez",
    role: "Farm Manager, Vasquez Family Ranch",
  },
] as const;

export const BLOG_POSTS = [
  {
    title: "Inside Carbon-Capsule Technology",
    excerpt: "How precision-engineered capsules rewrite 35 years of fertilizer convention.",
    date: "Mar 12, 2026",
    category: "Science",
  },
  {
    title: "From Lab to Acre: Early Access Results",
    excerpt: "Field data from our first 12,000 acres of CropTab deployments.",
    date: "Feb 28, 2026",
    category: "Research",
  },
  {
    title: "The Case for Emissions-Free Fertilizer",
    excerpt: "Why clean production beats carbon offsets for modern agriculture.",
    date: "Feb 14, 2026",
    category: "Sustainability",
  },
] as const;

export const PARTNER_LOGOS = [
  "AgriTech Alliance",
  "Soil Science Institute",
  "Prairie Research",
  "GreenField Labs",
  "Heartland Cooperative",
  "Carbon Neutral Ag",
] as const;
