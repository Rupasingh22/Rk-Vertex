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
    title: "RK Fashion & Lifestyle Marketplace",
    category: "ecommerce",
    description:
      "A modern fashion e-commerce platform with AI-powered recommendations, real-time inventory, and a seamless checkout experience.",
    image: "/images/portfolio/project-1.jpg",
    link: "https://rk-fashion-lifestyle-marketplace.vercel.app/",
    tags: ["React", "Node.js", "Stripe", "E-Commerce"],
  },
  {
    id: "project-2",
    title: "RK HOME FURNITURE MARKETPLACE",
    category: "ecommerce",
    description:
"A home furniture marketplace featuring furniture collections, interior inspiration, product details, room styling, and seamless online shopping experiences.",
    image: "/images/portfolio/project-2.jpg",
    link: "https://rk-home-furniture-marketplace.vercel.app/",
    tags: ["React Native", "Firebase", "Mobile App", "Health"],
  },
  {
    id: "project-3",
    title: "RK Jewellery Marketplace",
    category: "ecommerce",
    description:
"A premium jewellery website with elegant product galleries, collection filters, detailed product views, pricing displays, and seamless shopping experiences.",
    image: "/images/portfolio/project-3.jpg",
    link: "https://rk-jewellery-marketplace.vercel.app/",
    tags: ["Next.js", "Mapbox", "Real Estate", "SEO"],
  },
  {
    id: "project-4",
    title: "RK EVENT",
    category: "website",
    description:
"Complete event management platform for seamless event planning — event listings, booking, ticket management, and attendee coordination.",
    image: "/images/portfolio/project-4.jpg",
    link: "https://rk-event-snowy.vercel.app/",
    tags: ["Branding", "Logo Design", "Packaging", "Illustration"],
  },
  {
    id: "project-5",
    title: "RK NGO",
    category: "website",
    description:
"A professional NGO platform featuring project showcases, donation management, volunteer registration, community engagement, and social impact initiatives.",
    image: "/images/portfolio/project-5.jpg",
    link: "https://rk-ngo.vercel.app/",
    tags: ["Next.js", "PostgreSQL", "Education", "LMS"],
  },
  {
    id: "project-6",
    title: "RK FOOD",
    category: "website",
    description:
      "A food delivery website with real-time order tracking, restaurant dashboards, driver management, and payment integration.",
    image: "/images/portfolio/project-6.jpg",
    link: "https://rk-food-ten.vercel.app/",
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
