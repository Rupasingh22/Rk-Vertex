// ─── Types ───────────────────────────────────────────────────────────────────

export type PortfolioCategory =
  | "website"
  | "ecommerce"
  | "application"
  | "design";

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

export interface LogoItem {
  title: string;
  image: string;
}

export interface BannerItem {
  title: string;
  image: string;
}

// ─── Portfolio Projects ──────────────────────────────────────────────────────

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "project-1",
    title: "Urban Threads – Fashion E-Commerce",
    category: "ecommerce",
    description:
      "A modern fashion e-commerce platform with AI-powered recommendations, real-time inventory, and a seamless checkout experience.",
    image: "/images/portfolio/project-1.jpg",
    link: "ADD_PROJECT_URL_1",
    tags: ["React", "Node.js", "Stripe", "E-Commerce"],
  },
  {
    id: "project-2",
    title: "GreenPulse – Health & Wellness App",
    category: "application",
    description:
      "A cross-platform wellness app featuring workout tracking, meal planning, progress analytics, and community challenges.",
    image: "/images/portfolio/project-2.jpg",
    link: "ADD_PROJECT_URL_2",
    tags: ["React Native", "Firebase", "Mobile App", "Health"],
  },
  {
    id: "project-3",
    title: "Skyline Realtors – Real Estate Website",
    category: "website",
    description:
      "A premium real estate website with interactive property maps, virtual tours, mortgage calculators, and lead capture forms.",
    image: "/images/portfolio/project-3.jpg",
    link: "ADD_PROJECT_URL_3",
    tags: ["Next.js", "Mapbox", "Real Estate", "SEO"],
  },
  {
    id: "project-4",
    title: "CraftBrew Co. – Brand Identity",
    category: "design",
    description:
      "Complete brand identity design for an artisan brewery — logo, packaging, label design, and social media kit.",
    image: "/images/portfolio/project-4.jpg",
    link: "ADD_PROJECT_URL_4",
    tags: ["Branding", "Logo Design", "Packaging", "Illustration"],
  },
  {
    id: "project-5",
    title: "EduSpark – Online Learning Platform",
    category: "website",
    description:
      "A feature-rich e-learning platform with course management, video streaming, quizzes, certificates, and student dashboards.",
    image: "/images/portfolio/project-5.jpg",
    link: "ADD_PROJECT_URL_5",
    tags: ["Next.js", "PostgreSQL", "Education", "LMS"],
  },
  {
    id: "project-6",
    title: "QuickBite – Food Delivery App",
    category: "application",
    description:
      "A food delivery application with real-time order tracking, restaurant dashboards, driver management, and payment integration.",
    image: "/images/portfolio/project-6.jpg",
    link: "ADD_PROJECT_URL_6",
    tags: ["Flutter", "Node.js", "Google Maps", "Payments"],
  },
];

// ─── Logo Portfolio ──────────────────────────────────────────────────────────

export const logoPortfolio: LogoItem[] = [
  {
    title: "Vertex Studio Logo",
    image: "/images/logos/logo-1.png",
  },
  {
    title: "CraftBrew Co. Logo",
    image: "/images/logos/logo-2.png",
  },
  {
    title: "GreenPulse Logo",
    image: "/images/logos/logo-3.png",
  },
  {
    title: "Skyline Realtors Logo",
    image: "/images/logos/logo-4.png",
  },
  {
    title: "EduSpark Logo",
    image: "/images/logos/logo-5.png",
  },
  {
    title: "QuickBite Logo",
    image: "/images/logos/logo-6.png",
  },
];

// ─── Banner Portfolio ────────────────────────────────────────────────────────

export const bannerPortfolio: BannerItem[] = [
  {
    title: "Summer Sale Campaign",
    image: "/images/banners/banner-1.jpg",
  },
  {
    title: "Product Launch Banner",
    image: "/images/banners/banner-2.jpg",
  },
  {
    title: "Social Media Ad Set",
    image: "/images/banners/banner-3.jpg",
  },
  {
    title: "Event Promotion Banner",
    image: "/images/banners/banner-4.jpg",
  },
  {
    title: "App Download Campaign",
    image: "/images/banners/banner-5.jpg",
  },
  {
    title: "Holiday Special Banner",
    image: "/images/banners/banner-6.jpg",
  },
];
