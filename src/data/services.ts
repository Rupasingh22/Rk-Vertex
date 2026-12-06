// ─── Types ───────────────────────────────────────────────────────────────────

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
  features: string[];
}

export interface DemoSite {
  title: string;
  description: string;
  image: string;
  link: string;
}

export interface AppFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// ─── Main Services ───────────────────────────────────────────────────────────

export const mainServices: Service[] = [
  {
    id: "website-development",
    title: "Website Development",
    description:
      "We craft stunning, high-performance websites tailored to your brand. From sleek landing pages to complex e-commerce platforms, our websites are built to convert visitors into customers.",
    icon: "Globe",
    features: [
      "Responsive & Mobile-First Design",
      "SEO-Optimized Architecture",
      "Lightning-Fast Load Times",
      "CMS Integration (WordPress, Custom)",
      "E-Commerce Solutions",
      "Analytics & Performance Tracking",
      "SSL & Security Best Practices",
      "Ongoing Maintenance & Support",
    ],
  },
  {
    id: "application-development",
    title: "Application Development",
    description:
      "Transform your ideas into powerful, scalable applications. We build cross-platform mobile apps and robust web applications that deliver seamless user experiences and drive business growth.",
    icon: "Smartphone",
    features: [
      "Cross-Platform Mobile Apps (iOS & Android)",
      "Progressive Web Apps (PWA)",
      "Custom Web Applications",
      "API Development & Integration",
      "Real-Time Features & Notifications",
      "Cloud-Native Architecture",
      "User Authentication & Security",
      "App Store Deployment & Support",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    description:
      "Elevate your brand with captivating visual designs. From logos and brand identity to marketing collaterals and social media graphics, we create designs that leave a lasting impression.",
    icon: "Palette",
    features: [
      "Logo Design & Brand Identity",
      "Business Card & Stationery Design",
      "Social Media Graphics & Templates",
      "Banner & Advertisement Design",
      "Brochure & Flyer Design",
      "Packaging Design",
      "UI/UX Design Consultation",
      "Print-Ready & Digital Formats",
    ],
  },
];

// ─── Normal Website Demos ────────────────────────────────────────────────────

export const normalWebsiteDemos: DemoSite[] = [
  {
    title: "Corporate Business",
    description:
      "A clean, professional corporate website with modern aesthetics and smooth animations.",
    image: "/images/demos/normal-website-1.jpg",
    link: "ADD_DEMO_WEBSITE_URL_1",
  },
  {
    title: "Creative Portfolio",
    description:
      "A visually rich portfolio site designed for creatives, freelancers, and agencies.",
    image: "/images/demos/normal-website-2.jpg",
    link: "ADD_DEMO_WEBSITE_URL_2",
  },
  {
    title: "Restaurant & Café",
    description:
      "An appetizing restaurant website with menu integration, reservation system, and gallery.",
    image: "/images/demos/normal-website-3.jpg",
    link: "ADD_DEMO_WEBSITE_URL_3",
  },
  {
    title: "Healthcare & Clinic",
    description:
      "A trustworthy healthcare website with appointment booking and patient-friendly navigation.",
    image: "/images/demos/normal-website-4.jpg",
    link: "ADD_DEMO_WEBSITE_URL_4",
  },
  {
    title: "Education & Coaching",
    description:
      "An engaging educational platform with course listings, instructor profiles, and testimonials.",
    image: "/images/demos/normal-website-5.jpg",
    link: "ADD_DEMO_WEBSITE_URL_5",
  },
  {
    title: "Real Estate",
    description:
      "A property showcase website with listings, virtual tours, and lead capture forms.",
    image: "/images/demos/normal-website-6.jpg",
    link: "ADD_DEMO_WEBSITE_URL_6",
  },
];

// ─── E-Commerce Demos ────────────────────────────────────────────────────────

export const ecommerceDemos: DemoSite[] = [
  {
    title: "Fashion & Apparel",
    description:
      "A trendy fashion e-commerce store with product filtering, wishlist, and seamless checkout.",
    image: "/images/demos/ecommerce-1.jpg",
    link: "ADD_DEMO_ECOMMERCE_URL_1",
  },
  {
    title: "Electronics & Gadgets",
    description:
      "A feature-packed electronics store with comparison tools, reviews, and fast search.",
    image: "/images/demos/ecommerce-2.jpg",
    link: "ADD_DEMO_ECOMMERCE_URL_2",
  },
  {
    title: "Grocery & Organic",
    description:
      "A fresh grocery delivery platform with cart management, delivery scheduling, and offers.",
    image: "/images/demos/ecommerce-3.jpg",
    link: "ADD_DEMO_ECOMMERCE_URL_3",
  },
  {
    title: "Jewelry & Accessories",
    description:
      "An elegant jewelry store with high-resolution imagery, zoom, and gift wrapping options.",
    image: "/images/demos/ecommerce-4.jpg",
    link: "ADD_DEMO_ECOMMERCE_URL_4",
  },
  {
    title: "Furniture & Home Décor",
    description:
      "A sophisticated furniture store with room previews, dimensions, and delivery tracking.",
    image: "/images/demos/ecommerce-5.jpg",
    link: "ADD_DEMO_ECOMMERCE_URL_5",
  },
  {
    title: "Multi-Vendor Marketplace",
    description:
      "A scalable multi-vendor marketplace with seller dashboards, ratings, and order management.",
    image: "/images/demos/ecommerce-6.jpg",
    link: "ADD_DEMO_ECOMMERCE_URL_6",
  },
];

// ─── App Development Features ────────────────────────────────────────────────

export const appDevelopmentFeatures: AppFeature[] = [
  {
    id: "cross-platform",
    title: "Cross-Platform Development",
    description:
      "Build once, deploy everywhere. We use React Native and Flutter to deliver native-quality apps on both iOS and Android from a single codebase.",
    icon: "Layers",
  },
  {
    id: "ui-ux",
    title: "Intuitive UI/UX Design",
    description:
      "Every app we build is designed with the user in mind — intuitive navigation, beautiful interfaces, and delightful micro-interactions.",
    icon: "Figma",
  },
  {
    id: "backend",
    title: "Scalable Backend",
    description:
      "Robust server-side architecture with cloud databases, RESTful APIs, and real-time data sync to power your app at any scale.",
    icon: "Server",
  },
  {
    id: "security",
    title: "Enterprise-Grade Security",
    description:
      "End-to-end encryption, secure authentication, and compliance with industry standards to keep user data safe.",
    icon: "ShieldCheck",
  },
  {
    id: "analytics",
    title: "Built-In Analytics",
    description:
      "Integrated analytics dashboards to track user behavior, app performance, and business KPIs in real time.",
    icon: "BarChart3",
  },
  {
    id: "support",
    title: "Post-Launch Support",
    description:
      "Continuous monitoring, bug fixes, feature updates, and performance optimization even after your app goes live.",
    icon: "Headphones",
  },
];
