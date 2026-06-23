export type ServicePageCard = {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  link: string;
};

export type ServicePagePlan = {
  title: string;
  price: number;
  expiration: "monthly" | "yearly";
  shortDescription: string;
  description: string[];
  btnText: string;
  btnUrl: string;
  isPopular: boolean;
};

export const servicePageHero = {
  titleLines: ["Our", "Specialized Divisions"],
  descriptionLines: [
    "Al Namariq Group operates through multiple specialized",
    "divisions delivering reliable solutions in construction",
    "materials, interior systems, insulation technology, water",
    "pumps, IT services, and healthcare across the UAE.",
  ],
  image: "/assets/img/service/services-page/live/specialized-divisions-hero.png",
  imageWidth: 1920,
  imageHeight: 1080,
  backgroundImage: "/assets/img/service/services-page/live/specialized-divisions-bg.png",
  backgroundWidth: 1880,
  backgroundHeight: 930,
  breadcrumb: "Our Services",
};

export const servicePageServiceHeading = {
  subtitle: "Our Smart Solutions",
  titleLines: [
    "From construction to technology, we provide comprehensive solutions, and services across multiple, industries in the UAE.",
  ],
};

export const servicePageCards: ServicePageCard[] = [
  {
    slug: "building-materials",
    title: "Building Materials",
    shortDescription: "Supplying high-quality construction materials, ceiling systems, insulation products, and accessories across the UAE.",
    icon: "/assets/img/service/services-page/live/building-materials.png",
    iconWidth: 120,
    iconHeight: 120,
    link: "/services/building-materials",
  },
  {
    slug: "skyline-dcor",
    title: "Skyline Décor",
    shortDescription: "Specialists in decorative ceilings, drywall partitions, and acoustic interior systems for commercial and residential projects.",
    icon: "/assets/img/service/services-page/live/skyline-decor.png",
    iconWidth: 120,
    iconHeight: 120,
    link: "/services/skyline-dcor",
  },
  {
    slug: "insulation-division",
    title: "Insulation Division",
    shortDescription: "Providing high-performance thermal and acoustic insulation materials for construction, and industrial applications.",
    icon: "/assets/img/service/services-page/live/insulation-division.png",
    iconWidth: 120,
    iconHeight: 120,
    link: "/services/insulation-division",
  },
  {
    slug: "pump-division",
    title: "Pump Division",
    shortDescription: "Valeri Pumps delivers high-performance water pumping solutions for residential, commercial, and industrial applications.",
    icon: "/assets/img/service/services-page/live/pump-division.png",
    iconWidth: 120,
    iconHeight: 120,
    link: "/services/pump-division",
  },
  {
    slug: "it-solutions",
    title: "IT Solutions",
    shortDescription: "Providing ERPNext, POS systems, automation, and digital transformation services for modern businesses.",
    icon: "/assets/img/service/services-page/live/it-solutions.png",
    iconWidth: 120,
    iconHeight: 120,
    link: "/services/it-solutions",
  },
];

export const servicePageTextSliderItems = [
  "Building Materials Supply",
  "Ceiling & Partition Systems",
  "Insulation Solutions",
  "Valeri Pump Technology",
  "ERP & IT Services",
  "Healthcare & Aesthetic Care",
];

const pricingDescription = [
  "Unlimited cards",
  "Automated management",
  "SOX compliance",
  "Local video issuance",
  "Limited tools",
];

export const servicePagePricing = {
  subtitle: "Affordable pricing",
  titleLines: ["Special offer! choose", "your pack today"],
  shapeImage: "/assets/img/service/services-page/services-page-price-shape.png",
  shapeWidth: 920,
  shapeHeight: 753,
  monthly: [
    {
      title: "Free",
      price: 0,
      expiration: "monthly" as const,
      shortDescription: "Organize your daily task for free without any cost",
      description: pricingDescription,
      btnText: "Join This Plan",
      btnUrl: "/contact",
      isPopular: false,
    },
    {
      title: "Pro",
      price: 48,
      expiration: "monthly" as const,
      shortDescription: "Best for organizing your daily creative tasks",
      description: [
        "Unlimited project boards",
        "Task & asset collaboration",
        "Custom brand templates",
        "Email support",
        "Access to free design tools",
      ],
      btnText: "Join This Plan",
      btnUrl: "/contact",
      isPopular: true,
    },
    {
      title: "Business",
      price: 140,
      expiration: "monthly" as const,
      shortDescription: "Perfect for freelancers and small creative teams",
      description: [
        "5 active projects",
        "Basic brand kit support",
        "Client feedback portal",
        "Simple task assignment",
        "Email & ticket support",
      ],
      btnText: "Join This Plan",
      btnUrl: "/contact",
      isPopular: false,
    },
  ] satisfies ServicePagePlan[],
  yearly: [
    {
      title: "Free",
      price: 0,
      expiration: "yearly" as const,
      shortDescription: "Stay organized all year at no cost",
      description: pricingDescription,
      btnText: "Join This Plan",
      btnUrl: "/contact",
      isPopular: false,
    },
    {
      title: "Pro",
      price: 480,
      expiration: "yearly" as const,
      shortDescription: "Year-round creative collaboration for professionals",
      description: [
        "Unlimited project boards",
        "Task & asset collaboration",
        "Custom brand templates",
        "Email support",
        "Access to free design tools",
      ],
      btnText: "Join This Plan",
      btnUrl: "/contact",
      isPopular: true,
    },
    {
      title: "Business",
      price: 1390,
      expiration: "yearly" as const,
      shortDescription: "Advanced support for your team's yearly goals",
      description: [
        "5 active projects",
        "Basic brand kit support",
        "Client feedback portal",
        "Simple task assignment",
        "Email & ticket support",
      ],
      btnText: "Join This Plan",
      btnUrl: "/contact",
      isPopular: false,
    },
  ] satisfies ServicePagePlan[],
};

export const servicePageProcess = {
  subtitle: "Services Overview",
  titleLines: ["We think out of the box", "and follow the", "Al Namariq", "process"],
  descriptionLines: [
    "Our operational energy comes from innovation, efficiency,",
    "and sustainability. We deliver solutions that are reliable,",
    "cost-effective, and future-ready across construction, IT,",
    "and healthcare sectors.",
  ],
  steps: [
    ["Research", "and Analysis"],
    ["Identifying the", "Challenge"],
    ["Design, Plan,", "and Wireframing"],
    ["Implementation", "and Delivery"],
  ],
  image: "/assets/img/service/services-page/live/al-namariq-process.jpg",
  imageWidth: 1640,
  imageHeight: 924,
  videoUrl: "https://www.youtube.com/watch?v=VCPGMjCW0is",
};
