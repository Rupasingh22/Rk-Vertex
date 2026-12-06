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
    name: "Urban Threads",
    title: "Modern Fashion E-Commerce Platform",
    category: "E-Commerce Website",
    description:
      "A high-converting online fashion storefront engineered for speed and visual storytelling. Features dynamic collection filtering, smart product recommendations, real-time inventory synchronization, and a streamlined multi-step checkout flow.",
    image: "/images/portfolio/project-1.jpg",
    liveUrl: "https://www.rabrix.com/",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Stripe"],
  },
  {
    id: "skyline-realtors",
    name: "Skyline Realtors",
    title: "Luxury Real Estate Showcase & Portal",
    category: "Real Estate Website",
    description:
      "An interactive property discovery platform designed for an upscale brokerage. Includes interactive neighborhood maps, immersive virtual tour galleries, real-time mortgage calculators, and instant agent inquiry workflows.",
    image: "/images/portfolio/project-3.jpg",
    liveUrl: "ADD_LIVE_WEBSITE_URL_2",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Mapbox", "SEO"],
  },
  {
    id: "eduspark",
    name: "EduSpark",
    title: "Interactive Online Learning Platform",
    category: "Education & LMS Website",
    description:
      "A comprehensive digital academy and learning management system built to scale effortlessly. Offers structured course catalogs, adaptive video streaming, progress tracking dashboards, interactive assessments, and automated certification.",
    image: "/images/portfolio/project-5.jpg",
    liveUrl: "ADD_LIVE_WEBSITE_URL_3",
    techStack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "REST API"],
  },
  {
    id: "apex-corporate",
    name: "Apex Advisory",
    title: "Enterprise Corporate & Consulting Website",
    category: "Corporate Website",
    description:
      "A refined corporate web presence crafted for a global strategy consultancy. Built with editorial-grade typography, case-study showcases, fast static-optimized page loads, and conversion-focused consultation funnels.",
    image: "/images/portfolio/project-4.jpg",
    liveUrl: "ADD_LIVE_WEBSITE_URL_4",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
];
