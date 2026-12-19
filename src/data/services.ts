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
    title: "RK EVENT",
    description:
"A dynamic event management website with modern aesthetics, event showcases, ticket booking, and smooth animations.",
    image: "/images/demos/normal-website-1.jpg",
    link: "https://rk-event-snowy.vercel.app/",
  },
  {
    title: "RK REAL STATE",
    description:
"A visually rich real estate website designed for property buyers, sellers, investors, and agencies.",
    image: "/images/demos/normal-website-2.jpg",
    link: "https://rk-real-state.vercel.app/",
  },
  {
    title: "RK LEARNING",
    description:
"A comprehensive learning platform featuring course management, video lessons, student dashboards, interactive quizzes, and automated certificates.",
    image: "/images/demos/normal-website-3.jpg",
    link: "https://rk-learning.vercel.app/",
  },
  {
    title: "RK NGO",
    description:
"A trusted NGO website featuring donation management, volunteer registration, fundraising campaigns, and community-focused navigation.",
    image: "/images/demos/normal-website-4.jpg",
    link: "https://rk-ngo.vercel.app/",
  },
  {
    title: "RK WEST TO WORTH",
    description:
"An innovative resale marketplace for buying and selling pre-owned products, featuring product listings, seller profiles, and affordable deals.",
    image: "/images/demos/normal-website-5.jpg",
    link: "https://rk-west-to-worth.vercel.app/",
  },
  {
    title: "RK FOOD",
    description:
"A modern food ordering website featuring restaurant listings, interactive menus, online ordering, and secure payment options.",
    image: "/images/demos/normal-website-6.jpg",
    link: "https://rk-food-ten.vercel.app/",
  },
];

// ─── E-Commerce Demos ────────────────────────────────────────────────────────

export const ecommerceDemos: DemoSite[] = [
  {
    title: "RK RESTURENT",
    description:
"A modern restaurant website featuring food menus, category filtering, online ordering, table reservations, and seamless dining experiences.",
    image: "/images/demos/ecommerce-1.jpg",
    link: "https://rk-resturent.vercel.app/",
  },
  {
    title: "RK BEAUTY SALON",
    description:
"A modern beauty salon website featuring service collections, treatment details, stylist profiles, customer reviews, and seamless appointment booking.",
    image: "/images/demos/ecommerce-2.jpg",
    link: "https://rk-beauty-salon.vercel.app/",
  },
  {
    title: "RK RENTAL",
    description:
"A modern rental platform featuring property listings, category filtering, booking management, rental scheduling, and exclusive offers.",
    image: "/images/demos/ecommerce-3.jpg",
    link: "https://rk-rental.vercel.app/",
  },
  {
    title: "RK BOOKS & STATIONERY",
    description:
"An elegant books and stationery store with detailed product previews, category filtering, wishlist, and gift wrapping options.",
    image: "/images/demos/ecommerce-4.jpg",
    link: "https://rk-books-stationery-marketplace.vercel.app/",
  },
  {
    title: "RK SPORTS & FITNESS",
    description:
"A dynamic sports and fitness store with product showcases, equipment details, workout essentials, and delivery tracking.",
    image: "/images/demos/ecommerce-5.jpg",
    link: "https://rk-sports-fitness-marketplace.vercel.app/",
  },
  {
    title: "RK AUTOMOBILE MARKETPLACE",
    description:
"A scalable automobile marketplace Website with vehicle listings, seller profiles, ratings, and vehicle inquiry management.",
    image: "/images/demos/ecommerce-6.jpg",
    link: "https://rk-automobile-marketplace.vercel.app/",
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
