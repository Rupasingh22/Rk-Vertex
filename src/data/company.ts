// ─── Types ───────────────────────────────────────────────────────────────────

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  mission: string;
  vision: string;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: string; // lucide-react icon name
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: string;
}

export interface SocialLinks {
  instagram: string;
  facebook: string;
  twitter: string;
  linkedin: string;
  youtube: string;
  github: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  mapEmbedUrl: string;
  socialLinks: SocialLinks;
}

export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}

// ─── Company Info ────────────────────────────────────────────────────────────

export const companyInfo: CompanyInfo = {
  name: "RK Vertex",
  tagline: "Where Ideas Meet Digital Excellence",
  description:
    "RK Vertex is a creative digital agency specializing in website development, application development, and graphic design. We help businesses establish a powerful online presence through innovative technology and stunning design.",
  mission:
    "To empower businesses of all sizes with world-class digital solutions that drive growth, enhance brand visibility, and create lasting impact in the digital landscape.",
  vision:
    "To become the most trusted digital partner for businesses worldwide — known for creativity, reliability, and delivering results that exceed expectations.",
};

// ─── Core Values ─────────────────────────────────────────────────────────────

export const values: ValueItem[] = [
  {
    title: "Creativity",
    description:
      "We push boundaries and think outside the box to deliver fresh, original solutions that set your brand apart.",
    icon: "Lightbulb",
  },
  {
    title: "Innovation",
    description:
      "We embrace the latest technologies and methodologies to build future-proof digital products.",
    icon: "Rocket",
  },
  {
    title: "Quality",
    description:
      "Every pixel, every line of code, every design element is crafted with meticulous attention to detail.",
    icon: "Award",
  },
  {
    title: "Transparency",
    description:
      "We keep you informed at every stage — clear communication, honest timelines, and no hidden costs.",
    icon: "Eye",
  },
  {
    title: "Client Satisfaction",
    description:
      "Your success is our success. We go above and beyond to ensure every project meets and exceeds your expectations.",
    icon: "Heart",
  },
  {
    title: "Growth",
    description:
      "We build solutions designed to scale with your business, ensuring long-term value and sustainable growth.",
    icon: "TrendingUp",
  },
];

// ─── Our Process ─────────────────────────────────────────────────────────────

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Understand",
    description:
      "We begin by deeply understanding your business, goals, target audience, and competitors. Through discovery sessions and research, we build a clear picture of what success looks like for your project.",
    icon: "Search",
  },
  {
    step: 2,
    title: "Plan & Design",
    description:
      "We create detailed wireframes, sitemaps, and visual mockups. You'll see the design take shape before a single line of code is written — ensuring we're aligned on every detail.",
    icon: "PenTool",
  },
  {
    step: 3,
    title: "Development",
    description:
      "Our developers bring the design to life using modern, scalable technologies. We follow agile practices with regular check-ins so you're always in the loop.",
    icon: "Code2",
  },
  {
    step: 4,
    title: "Testing & Refinement",
    description:
      "Rigorous quality assurance across devices, browsers, and scenarios. We test for performance, accessibility, and security — and refine until everything is flawless.",
    icon: "CheckCircle2",
  },
  {
    step: 5,
    title: "Delivery",
    description:
      "We deploy your project to production, provide thorough documentation and training, and offer ongoing support to ensure everything runs smoothly post-launch.",
    icon: "Rocket",
  },
];

// ─── Why Choose Us ───────────────────────────────────────────────────────────

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Experienced Team",
    description:
      "Our skilled team of designers, developers, and strategists brings years of combined expertise across diverse industries.",
    icon: "Users",
  },
  {
    title: "Custom Solutions",
    description:
      "No cookie-cutter templates. Every project is built from scratch to match your unique brand, goals, and audience.",
    icon: "Wrench",
  },
  {
    title: "On-Time Delivery",
    description:
      "We respect your timelines. Our agile workflow and clear milestones ensure your project is delivered on schedule.",
    icon: "Clock",
  },
  {
    title: "Affordable Pricing",
    description:
      "Premium quality doesn't have to break the bank. We offer competitive pricing with flexible packages for every budget.",
    icon: "BadgeDollarSign",
  },
  {
    title: "24/7 Support",
    description:
      "We're here whenever you need us. Our dedicated support team ensures your digital assets are always running at peak performance.",
    icon: "Headphones",
  },
  {
    title: "Proven Results",
    description:
      "Our portfolio speaks for itself — dozens of successful projects, happy clients, and measurable business growth.",
    icon: "Trophy",
  },
];

// ─── Contact Info ────────────────────────────────────────────────────────────

export const contactInfo: ContactInfo = {
  email: "rkvertex@gmail.com",
  phone: "9356508960",
  whatsapp: "9356508960",
  address: "Pune, Maharashtra, India",
  mapEmbedUrl: "ADD_GOOGLE_MAPS_EMBED_URL",
  socialLinks: {
    instagram: "ADD_INSTAGRAM_URL",
    facebook: "ADD_FACEBOOK_URL",
    twitter: "ADD_TWITTER_URL",
    linkedin: "ADD_LINKEDIN_URL",
    youtube: "ADD_YOUTUBE_URL",
    github: "ADD_GITHUB_URL",
  },
};

// ─── Navigation Structure ────────────────────────────────────────────────────

export const navigation: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Website Development",
        href: "/services/website-development",
        description: "Custom websites, landing pages & e-commerce stores",
        icon: "Globe",
      },
      {
        label: "Application Development",
        href: "/services/application-development",
        description: "Mobile apps & web applications for iOS & Android",
        icon: "Smartphone",
      },
      {
        label: "Graphic Design",
        href: "/services/graphic-design",
        description: "Logos, branding, banners & marketing collaterals",
        icon: "Palette",
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact",
  },
];
