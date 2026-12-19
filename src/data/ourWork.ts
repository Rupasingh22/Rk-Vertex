// ─── Types ───────────────────────────────────────────────────────────────────

export interface WorkProject {
  id: string;
  name: string;
  title: string;
  category: string;
  description: string;
  image: string;
  /**
   * Add the actual live website URL (must start with https:// or http://).
   * Leave as placeholder until the live URL is ready.
   */
  liveUrl: string;
  techStack: string[];
}

// ─── Completed Website Projects ──────────────────────────────────────────────
// Easily add, remove, or update projects here.
// Place screenshot images inside `public/images/portfolio/` (or use full image URLs)
// and replace `ADD_LIVE_WEBSITE_URL_*` with actual live website URLs.

export const ourWorkProjects: WorkProject[] = [
  {
    id: "urban-threads",
    name: "RK-Online-Supermarket",
    title: "Supermarket E-Commerce Platform",
    category: "E-Commerce Website",
    description:
      "A high-converting online supermarket storefront engineered for speed and seamless shopping experiences. Features dynamic product category filtering, smart product recommendations, real-time inventory synchronization, and a streamlined multi-step checkout flow.",
    image: "/images/portfolio/project-1.jpg",
    liveUrl: "https://rk-online-supermarket.vercel.app/",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Stripe"],
  },
  {
    id: "skyline-realtors",
    name: "RK-Jewellery-Marketplace",
    title: "Luxury Real Estate Showcase & Portal",
    category: "Real Estate Website",
    description:
      "An interactive jewellery shopping platform designed for a premium retail experience. Includes elegant product collections, advanced jewellery filters, immersive product galleries, real-time pricing details, and seamless customer inquiry and checkout workflows.",
    image: "/images/portfolio/project-3.jpg",
    liveUrl: "https://rk-jewellery-marketplace.vercel.app/",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Mapbox", "SEO"],
  },
  {
    id: "eduspark",
    name: "Rk-Home-Furniture-Marketplace",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
      "A comprehensive online furniture marketplace built to deliver a seamless home shopping experience. Offers curated furniture collections, advanced product filtering, immersive product galleries, detailed specifications, and streamlined shopping and checkout workflows.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-home-furniture-marketplace.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Rk-Automobile-Marketplace",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium automotive marketplace designed to deliver a seamless vehicle discovery and buying experience. Features advanced vehicle filtering, detailed specifications, immersive car galleries, transparent pricing, and streamlined customer inquiry workflows.",      
    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-automobile-marketplace.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
    {
    id: "eduspark",
    name: "Rk-Fashion-Lifestyle-Marketplace",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
"A premium fashion and lifestyle marketplace designed to deliver a seamless online shopping experience. Features curated fashion collections, advanced product filtering, personalized recommendations, immersive product galleries, and streamlined shopping and checkout workflows.",      
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-fashion-lifestyle-marketplace.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "RK-Beauty-Personal-Care-Marketplace",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium beauty and personal care marketplace designed to deliver an elevated shopping experience. Features curated beauty collections, advanced product filtering, personalized recommendations, detailed product galleries, and seamless shopping and checkout workflows.",    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-beauty-personal-care-marketplace.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "eduspark",
    name: "Rk-Sports-Fitness-Marketplace",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
"A premium sports and fitness marketplace designed to deliver a seamless shopping experience. Features curated fitness collections, advanced product filtering, personalized product recommendations, detailed product galleries, and streamlined shopping and checkout workflows.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-sports-fitness-marketplace.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Rk Beauty Salon",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium beauty salon website designed to deliver an elegant and seamless client experience. Features sophisticated service showcases, stylist portfolios, immersive beauty galleries, treatment details, and streamlined appointment booking and inquiry workflows.",
    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-beauty-salon.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "eduspark",
    name: "Rk-Books-Stationery-Marketplace",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
"A premium books and stationery marketplace designed to deliver a seamless online shopping experience. Features curated book collections, advanced product filtering, personalized recommendations, detailed product previews, and streamlined shopping and checkout workflows.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-books-stationery-marketplace.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Rk-Adoption",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A compassionate adoption platform designed to connect loving families with animals in need of a home. Features detailed pet profiles, advanced breed and age filtering, immersive pet galleries, adoption inquiry forms, and streamlined application workflows.",
    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-adoption.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "eduspark",
    name: "Rk-Tours",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
"A premium travel and tour booking platform designed to deliver seamless travel planning experiences. Features curated tour packages, advanced destination filtering, immersive travel galleries, detailed itinerary previews, and streamlined booking and inquiry workflows.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-tours-xi.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Rk West-to-worth",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium fashion resale marketplace designed to make sustainable shopping effortless and accessible. Features curated pre-owned collections, advanced product filtering, detailed item descriptions, authentic product galleries, and streamlined buying and selling workflows.",
    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-west-to-worth.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "eduspark",
    name: "Rk-Hotel",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
"A premium hotel booking platform designed to deliver seamless accommodation discovery and reservation experiences. Features curated hotel collections, advanced room filtering, immersive property galleries, detailed amenities, real-time availability, and streamlined booking workflows.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-hotel-phi.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Rk Ngo",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A professional NGO website designed to amplify social impact and inspire meaningful community engagement. Features compelling mission showcases, impactful project galleries, transparent donation sections, volunteer registration forms, and streamlined supporter engagement workflows.",
    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-ngo.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "eduspark",
    name: "Rk Rental",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
"An advanced rental marketplace designed to simplify property and equipment rental experiences. Features curated rental listings, advanced category filtering, detailed item descriptions, availability tracking, transparent pricing, and streamlined booking and inquiry workflows.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "https://rk-rental.vercel.app/",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Rk Food",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium food ordering platform designed to deliver a seamless online dining experience. Features curated food menus, advanced cuisine filtering, mouthwatering food galleries, real-time order tracking, and streamlined ordering and checkout workflows.",    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-food-ten.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
    {
    id: "apex-corporate",
    name: "Rk Resturent",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium food ordering platform designed to deliver a seamless online dining experience. Features curated food menus, advanced cuisine filtering, mouthwatering food galleries, real-time order tracking, and streamlined ordering and checkout workflows.",    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-resturent.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "apex-corporate",
    name: "Rk Real State",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium food ordering platform designed to deliver a seamless online dining experience. Features curated food menus, advanced cuisine filtering, mouthwatering food galleries, real-time order tracking, and streamlined ordering and checkout workflows.",    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-real-state.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "apex-corporate",
    name: "Rk Corporate",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
"A premium food ordering platform designed to deliver a seamless online dining experience. Features curated food menus, advanced cuisine filtering, mouthwatering food galleries, real-time order tracking, and streamlined ordering and checkout workflows.",    image: "/images/portfolio/project-4.jpg",
    liveUrl: "https://rk-corporate.vercel.app/",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  
];
