import type {
  NavItem,
  SBUItem,
  WorkPrinciple,
  ClientItem,
  MetricItem,
  PartnerActivity,
  MediaEvent,
} from "@/types";

export const SITE_INFO = {
  name: "Celero Group",
  legalName: "Celero Limited",
  domain: "https://celerobd.com",
  tagline:
    "Successful transformation of technology depends on understanding customers' behavior.",
  address: "Apt: 2A, House: 63, Road: 1, Block: I, Banani, Dhaka 1213",
  addressFormatted: "Apt: 2A, House: 63, Road: 1, Block: I, Banani, Dhaka-1213, Bangladesh",
  phone: "+880 1844-495600",
  phoneHref: "tel:+8801844495600",
  email: "info@celerobd.com",
  emailHref: "mailto:info@celerobd.com",
  linkedin: "https://linkedin.com/company/celero-limited",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Celero%20Ltd.%20Banani%2C%20Dhaka&t=m&z=16&output=embed&iwloc=near",
  logo: "/assets/logo/celero-logo.webp",
} as const;

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Founder & Management", href: "/founder-and-management" },
  {
    label: "SBUs",
    href: "/sbus",
    children: [
      { label: "All Business Units", href: "/sbus" },
      { label: "Celero Lives", href: "/celero-lives" },
      { label: "Shetu Digital", href: "/shetu-digital" },
      { label: "Pure Lives", href: "/pure-lives" },
    ],
  },
  { label: "Media", href: "/media" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS: NavItem[] = [
  { label: "Founder & Management", href: "/founder-and-management" },
  { label: "Strategic Business Units", href: "/sbus" },
  { label: "Celero Lives", href: "/celero-lives" },
  { label: "Shetu Digital", href: "/shetu-digital" },
  { label: "Pure Lives", href: "/pure-lives" },
  { label: "Media", href: "/media" },
  { label: "Blog", href: "/blog" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export const ABOUT_CELERO = {
  eyebrow: "ABOUT THE CELERO GROUP",
  heading: "Nationwide technology-driven distribution and digital platform management.",
  description:
    "Celero aspires to become a technologically advanced distribution, delivery, online & digital platform management company which will provide nationwide end-to-end availability of innovative, hygienic, socially responsible and technologically advanced products and services by ensuring secure & fast movement through convenient modes of transport for all customer segments.",
  image: "/assets/general/about-celero-group.webp",
};

export const SBUS: SBUItem[] = [
  {
    id: "celero-lives",
    name: "Celero Lives Ltd.",
    shortName: "Celero Lives",
    href: "/celero-lives",
    tagline: "Digital Financial Services & Nationwide Distribution",
    summary:
      "Established in July 2018 by seasoned professionals, Celero Lives operates an integrated distribution model across Digital Financial Services (DFS) and automotive & industrial lubricants, catering to more than one million people.",
    activities: [
      "Service Product Distribution",
      "Physical Product Distribution",
      "Business Solutions",
    ],
    cardImage: "/assets/celero-lives/celero-lives-card.webp",
    overviewImage: "/assets/celero-lives/celero-lives-overview.webp",
  },
  {
    id: "shetu-digital",
    name: "Shetu Digital Ltd.",
    shortName: "Shetu Digital",
    href: "/shetu-digital",
    tagline: "Integrated Micro-SME Ecosystem & Fintech Solutions",
    summary:
      "An integrated platform building a unified ecosystem for Micro-SMEs by combining a B2B marketplace, logistics and commodity delivery with digital financial solutions to minimize middleman layers.",
    activities: [
      "B2B Marketplace",
      "Commodity Delivery",
      "Technology Solutions",
    ],
    cardImage: "/assets/shetu-digital/shetu-digital-card.webp",
    overviewImage: "/assets/shetu-digital/shetu-digital-overview.webp",
  },
  {
    id: "pure-lives",
    name: "Pure Lives Ltd.",
    shortName: "Pure Lives",
    href: "/pure-lives",
    tagline: "Safe, Authentic Food & Health Solutions (B2C)",
    summary:
      "A reliable provider of food and health items committed to fighting adulterated foods and ensuring a healthy community through safe, authentic B2C e-commerce and physical retail.",
    activities: ["E-Commerce (B2C)", "Physical Shop"],
    cardImage: "/assets/pure-lives/pure-lives-card.webp",
    overviewImage: "/assets/pure-lives/pure-lives-card.webp",
    externalUrl: "https://sabujuddyog.com/",
  },
];

export const WORK_PRINCIPLES: WorkPrinciple[] = [
  {
    number: "01",
    title: "Commitment to Customer-Centric Innovation",
    description:
      "Celero Group is dedicated to customer-centric innovation, consistently seeking to understand and meet the evolving needs of its customers. By delivering tailored technological products and services, the company ensures that every offering is relevant, valuable, and future-ready. This focus on innovation keeps Celero at the forefront of industry trends, continually enhancing the lives of the people it serves.",
  },
  {
    number: "02",
    title: "Excellence Through Strategic Partnerships",
    description:
      "Celero Group harnesses the power of strategic partnerships to enhance its service offerings. Collaborating with key players in the technology and financial sectors, the company integrates advanced technology and expertise into its operations. These partnerships enable Celero to deliver cutting-edge solutions that meet global standards, ensuring excellence in every aspect of its business.",
  },
  {
    number: "03",
    title: "Employee-Centric Culture of Growth",
    description:
      "Celero Group prioritizes an employee-centric culture, recognizing its team as its greatest asset. The company fosters a supportive work environment that promotes continuous learning, growth, and well-being. With a leadership team rich in experience, Celero Lives encourages knowledge sharing and professional development, building a motivated workforce that drives the company’s success.",
  },
];

export const DISTRIBUTION_AREAS = {
  intro:
    "We are one of the largest master distributors of Nagad in 8 key regions across Bangladesh where we distribute Nagad products and services.",
  insideDhaka: ["Vattara", "Mirpur", "Savar", "Bangshal"],
  outsideDhaka: ["Rangpur", "Gaibandha", "Bogura", "Rajshahi"],
  image: "/assets/general/distribution-network.webp",
};

export const CLIENTS: ClientItem[] = [
  { name: "Nagad", logo: "/assets/clients/nagad-logo.webp", sector: "Digital Financial Services" },
  { name: "Total", logo: "/assets/clients/total-logo.webp", sector: "Automotive & Industrial Lubricants" },
  { name: "Mobil", logo: "/assets/clients/mobil-logo.webp", sector: "Automotive & Industrial Lubricants" },
  { name: "Shell", logo: "/assets/clients/shell-logo.webp", sector: "Automotive & Industrial Lubricants" },
];

export const FOUNDER_DATA = {
  name: "Rezaul Hossain",
  roleLabel: "The Founder",
  quote:
    "Successful transformation of technology depends on understanding customers' behavior.",
  image: "/assets/management/rezaul-hossain.webp",
  positions: [
    "Managing Director & CEO — Celero Limited",
    "Managing Director — Shetu Digital",
    "Advisor to the Board — KIU Global Ltd",
    "Chairman — Algorithm Generation Ltd",
  ],
  bioPrimary: [
    "Rezaul Hossain is an innovative and visionary corporate leader, having extensive exposure in transforming Bangladeshi consumers from Wireless to Cashless.",
    "He has more than 29 years of work experience in Sales, Distribution, Marketing, International Roaming, Logistics, Project Management and Product Development in ICT, Telecommunication and Digital Money industries.",
    "Previously he has served in Grameenphone (a Telenor Venture), Citycell, and Airtel Bangladesh (a Bharti Airtel venture) at various leadership capacities.",
    "In his role as the Chief Commercial Officer (CCO) of bKash, he guided the company to drive revenue and customer acquisition in a compliant manner. His decisive leadership helped bKash reach over 22 million customers within five years, making it the world's largest mobile financial service provider in terms of number of subscribers, agents, and transactions.",
    "Reza is the founder Managing Director & CEO of Celero, which aims to be a platform for socioeconomic development and enriching lives in Bangladesh.",
  ],
  book: {
    title: "Wireless to Cashless",
    role: "Author",
    coverImage: "/assets/management/wireless-to-cashless-book.webp",
    summary:
      "Chronicles the transformation of Bangladeshi consumers from telecommunications to mobile financial inclusion and digital commerce.",
  },
  bioSecondary: [
    "He is also the Adviser to the Board of KIU Global Ltd., a US-based global enterprise that pioneered cloud software for emerging markets and currently offers its services across six countries in the ASEAN region.",
    "Reza's financial service initiative Nagad was launched in the market in 2018 with a vision of becoming the first-ever full-fledged MAFS (Multiple-Access Financial Service) of Bangladesh.",
    "He has also served as the Managing Director and CEO of upay (A UCB Fintech Company Limited) from January 2022 to October 2022.",
    "His latest initiative is an integrated platform, Shetu Digital — which aims to be the single umbrella for building a unique ecosystem for Micro-SMEs. Through the combination of logistics, delivery service and a marketplace integrated with digital financial solutions, Shetu Digital plays a vital role in minimizing middleman layers between Micro-SMEs and consumers, empowering Micro-SMEs by removing entry barriers and ensuring their inclusion in the formal economy.",
    "He is currently serving as Chairman of Algorithm Generation, a tech solution provider dedicated to transforming lives and businesses, and currently manages a team of more than 500 people with diversified experience and skill sets.",
  ],
  managementTeam: {
    eyebrow: "ORGANIZATIONAL LEADERSHIP",
    heading: "Management Team.",
    description:
      "Bringing together more than 228+ years of collective experience in leadership positions across Fintech Financial Inclusion, Telecommunication, Business Transformation, GIS, Customer Buying Behavior, Sales, Marketing, Admin, and HR.",
    orgChartImage: "/assets/management/organizational-chart.webp",
  },
};

export const CELERO_LIVES_DATA = {
  overview: [
    "Celero Lives Limited — a conglomerate with a non-traditional operating model — started its journey in July 2018. The organization was established by a group of seasoned professionals who aim to establish a new type of business model with an integrated approach of delivering better value to the mass people.",
    "With a goal of touching thousands of lives with technological products and services, Celero Lives is catering to more than one million people nowadays. Currently the company is delivering services with an efficient team of professionals in Digital Financial Services (DFS), automotive and industrial lubricants, and business solutions.",
    "To keep the promise of adding more value to thousands of masses, Celero Lives continues to explore new routes of business as well as identifying new ways of doing things, maintaining its own benchmark.",
  ],
  achievementPeriod: "Jan 2019 to July 2024",
  achievements: [
    { value: "$2,587 M", label: "Total Transaction (Cash In + Cash Out)" },
    { value: "$1,748 M", label: "Agent Rebalancing" },
    { value: "$93 M", label: "Merchant & Utility Payment" },
    { value: "14,000", label: "Daily Serve Agents" },
  ] as MetricItem[],
  partnerActivities: [
    {
      number: "01",
      title: "Agent and Merchant Acquisition and Onboarding",
      description:
        "Celero Lives actively recruits and onboards both agents and merchants through its field force, utilizing established processes tailored to designated markets.",
    },
    {
      number: "02",
      title: "Agent Rebalancing",
      description:
        "Field forces perform the required daily rebalancing of agents. E-money and cash supply services are provided directly at agents' premises.",
    },
    {
      number: "03",
      title: "Merchant Rebalancing",
      description:
        "Cash is collected from different merchants' premises, and equivalent E-money is provided reliably and securely.",
    },
    {
      number: "04",
      title: "Cash Management",
      description:
        "Cash collection from agent premises followed by bank deposit, and bank cash withdrawal followed by agent service — market demand-centric cash management.",
    },
    {
      number: "05",
      title: "Merchandising",
      description:
        "Point-of-sale materials (POSM) are systematically placed and maintained at agent premises to strengthen brand visibility.",
    },
    {
      number: "06",
      title: "Key Performance Indicator (KPI) Achievement",
      description:
        "We are committed to hitting monthly KPIs on a regular basis through disciplined field execution.",
    },
    {
      number: "07",
      title: "Performance Reporting and Compliance",
      description:
        "Celero Lives' reporting system focuses on remote daily reports covering sales analysis, bank deposits, vault cash availability, and daily reconciliation.",
    },
  ] as PartnerActivity[],
};

export const SHETU_DIGITAL_DATA = {
  overview: [
    "Shetu Digital is an integrated platform that aims to be the single umbrella for building a unique ecosystem for Micro-SMEs. By combining a marketplace, logistics and delivery service with digital financial solutions, Shetu Digital plays a vital role in minimizing the middleman layers between Micro-SMEs and consumers. This empowers Micro-SMEs by removing their entry barriers and ensuring their inclusion in the formal economy. Once fully implemented, this will improve the livelihoods of millions of people and create further investment and employment opportunities in the country.",
    "Shetu Digital has two parts: Shetu Digital (B2B) and Pure Lives Limited (B2C). Together, they offer a comprehensive suite of market services that cater to the needs of businesses and customers. With a focus on innovative approaches through the use of modern technology, they are well-positioned to meet the evolving needs of the market.",
  ],
  partnerships: [
    {
      number: "01",
      title: "Personal Finance Management App",
      description:
        "Launch a cutting-edge app to help individuals manage their finances, budget, and investments efficiently.",
    },
    {
      number: "02",
      title: "Buy Now, Pay Later (BNPL) Products",
      description:
        "Develop BNPL solutions tailored to the needs of the Saudi market, promoting consumer flexibility in payments.",
    },
    {
      number: "03",
      title: "Fintech Products",
      description:
        "Create and introduce innovative fintech products that address the specific demands and gaps in the Saudi market.",
    },
    {
      number: "04",
      title: "eCommerce Platform for Small Businesses",
      description:
        "Develop an eCommerce platform similar to the Shopify model, empowering small businesses to sell online seamlessly.",
    },
    {
      number: "05",
      title: "Digital Bank Operations Support",
      description:
        "Assist in the operations and management of digital banks, leveraging fintech expertise to optimize performance.",
    },
    {
      number: "06",
      title: "Accounting Software for SMEs",
      description:
        "Launch an intuitive accounting software solution designed for small and medium-sized businesses, enhancing financial management.",
    },
    {
      number: "07",
      title: "Nationwide Distribution Business",
      description:
        "Support and enhance nationwide distribution networks, providing logistical and operational expertise.",
    },
    {
      number: "08",
      title: "Islamic Lifestyle Services Platform",
      description:
        "Aggregate Islamic lifestyle services into a single platform, providing a comprehensive digital ecosystem.",
    },
    {
      number: "09",
      title: "Product Development Assistance from Bangladesh",
      description:
        "Leverage our technology company's capabilities to assist in developing any product from Bangladesh for the Saudi market.",
    },
  ] as PartnerActivity[],
};

export const PURE_LIVES_DATA = {
  overview:
    "Pure Lives Limited is a reliable provider of food and health items. The company is committed to fighting against adulterated foods and ensuring a healthy community. To this end, Pure Lives has developed a wide range of food items and healthy diet solutions, all sourced from safe and authentic sources.",
  externalUrl: "https://sabujuddyog.com/",
  achievementPeriod: "Sep 2022 to July 2024",
  achievements: [
    { value: "$700 K", label: "Secondary Sales including Udiya Project" },
    { value: "20,000+", label: "Total Customers Served" },
  ] as MetricItem[],
  channels: [
    {
      title: "E-Commerce (B2C)",
      description:
        "Direct-to-consumer digital storefront delivering safe, authentic food and healthy diet solutions directly to households via our online platform.",
    },
    {
      title: "Physical Shop",
      description:
        "Dedicated retail experience enabling customers to inspect and purchase pure, unadulterated food and health products in person.",
    },
  ],
};

export const MEDIA_EVENTS: MediaEvent[] = [
  {
    id: "football-match-2024",
    title: "Friendly Football Match: PWTP-1 vs. Celero",
    date: "22 May 2024",
    location: "PWTP-1, Mawa, Munshiganj",
    category: "Community & Sports",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/football-match-2024-1_GoZufbnJc.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/football-match-2024-2_hcy7EOuyF.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/football-match-2024-3_mFMpRYvxw.webp",
    ],
  },
  {
    id: "annual-retreat-2024",
    title: "Celero Group Annual Retreat 2024",
    date: "3–5 March 2024",
    location: "Cox's Bazar",
    category: "Retreats & Picnics",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-retreat-2024-1_pfIV2LW6t.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-retreat-2024-2_So9GB9XfH.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-retreat-2024-3_jUxDx8dZy.webp",
    ],
  },
  {
    id: "annual-picnic-2024",
    title: "Celero Lives Annual Picnic 2024",
    date: "01 March 2024",
    location: "Pakshi Resort, Ishwardi, Pabna",
    category: "Retreats & Picnics",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2024-1_XtzICN0Pp.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2024-2_UvqCJXRJP.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2024-3_-uX8jFDPt.webp",
    ],
  },
  {
    id: "business-plan-workshop-2024",
    title: "Group's Business Plan Workshop 2024",
    date: "3–4 November 2023",
    location: "BRAC CDMA, Savar",
    category: "Business & Launches",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/business-plan-workshop-2024-1_QSydsJIX1.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/business-plan-workshop-2024-2_XMQSuAgE2.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/business-plan-workshop-2024-3_FE5AEke5J.webp",
    ],
  },
  {
    id: "lubricant-partner-meet-2023",
    title: "Celero Lives Lubricant Partner Meet",
    date: "2 May 2023",
    location: "Ka te Kacchi, Mirpur",
    category: "Business & Launches",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/lubricant-partner-meet-2023-1_AI1gYWb8R.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/lubricant-partner-meet-2023-2_bw9zKj2aX.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/lubricant-partner-meet-2023-3_86MWIVN-W.webp",
    ],
  },
  {
    id: "annual-picnic-2023-dhaka",
    title: "Celero Lives Annual Picnic 2023 (Dhaka Region)",
    date: "17 February 2023",
    location: "Reverie Holiday Resort, Salna, Gazipur",
    category: "Retreats & Picnics",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2023-dhaka-1_7EJSBnOIp.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2023-dhaka-2_oFN0q9jN5.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2023-dhaka-3_vJ2yf1BB2.webp",
    ],
  },
  {
    id: "annual-picnic-2023-north",
    title: "Celero Lives Annual Picnic 2023 (North Zone)",
    date: "10 February 2023",
    location: "BRAC Learning Centre, Bogura",
    category: "Retreats & Picnics",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2023-north-1_Nsvgojr83.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2023-north-2_mB_a1Elxu.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-picnic-2023-north-3_u_z-wJ06-.webp",
    ],
  },
  {
    id: "mtb-shetu-inauguration-2022",
    title: "MTB & Shetu Digital 1st Agent Banking Inauguration",
    date: "27 November 2022",
    location: "Chad Uddan, Mohammadpur, Dhaka",
    category: "Business & Launches",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/mtb-shetu-inauguration-2022-1_b0PsLM0bw.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/mtb-shetu-inauguration-2022-2_TEa_YZa22.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/mtb-shetu-inauguration-2022-3_nQ9bP_3r_.webp",
    ],
  },
  {
    id: "annual-retreat-2022",
    title: "Celero Group Annual Retreat 2022",
    date: "9 October 2022",
    location: "Green View Golf Club, Gazipur",
    category: "Retreats & Picnics",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-retreat-2022-1_rRZMdPa5B.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-retreat-2022-2_MBDgZ37k5.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/annual-retreat-2022-3_bosd_bHOA.webp",
    ],
  },
  {
    id: "business-plan-2023-cumilla",
    title: "Group's Business Plan 2023",
    date: "27–28 September 2022",
    location: "BRAC Learning Center, Cumilla",
    category: "Business & Launches",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/business-plan-2023-cumilla-1_dUufwrztb.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/business-plan-2023-cumilla-2_g6F3pNs3m.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/business-plan-2023-cumilla-3_GcnyyCKDu.webp",
    ],
  },
  {
    id: "pure-lives-revamp-2022",
    title: "Pure Lives (B2C) Brand Revamp Inauguration",
    date: "20 June 2022",
    location: "Adabor, Dhaka",
    category: "Business & Launches",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/pure-lives-revamp-2022-1_qRHw2giYm.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/pure-lives-revamp-2022-2_C69s_VjbE.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/pure-lives-revamp-2022-3_riFGl5fes.webp",
    ],
  },
  {
    id: "book-launch-2022",
    title: "Rezaul Hossain's Book 'Wireless to Cashless' Launch",
    date: "5 March 2022",
    location: "Boi Mela 2022, Adarsha Stall (333–336)",
    category: "Business & Launches",
    images: [
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/book-launch-2022-1_xwS2oFhwo.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/book-launch-2022-2_cLtcKl9Jd.webp",
      "https://ik.imagekit.io/h8ofvxxa6/celerobd/media/book-launch-2022-3_HKv0NMUQz.webp",
    ],
  },
];
