import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowUpRight, Heart } from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  LinkedinIcon,
  YoutubeIcon,
  GithubIcon,
} from "./ui/SocialIcons";
import Logo from "../assets/Logo.png";
import { companyInfo, contactInfo } from "../data/company";

interface FooterLink {
  label: string;
  to: string;
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

const quickLinks: FooterLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks: FooterLink[] = [
  { label: "Website Development", to: "/services/website-development/normal" },
  { label: "App Development", to: "/services/application-development" },
  { label: "Graphic Design", to: "/services" },
  { label: "Logo Design", to: "/services/graphic-design/logo" },
  { label: "Banner Design", to: "/services/graphic-design/banner" },
];

const socialLinks: SocialLink[] = [
  {
    icon: <InstagramIcon className="w-5 h-5" />,
    href: "https://instagram.com",
    label: "Instagram",
  },
  {
    icon: <FacebookIcon className="w-5 h-5" />,
    href: "https://facebook.com",
    label: "Facebook",
  },
  {
    icon: <TwitterIcon className="w-5 h-5" />,
    href: "https://twitter.com",
    label: "Twitter",
  },
  {
    icon: <LinkedinIcon className="w-5 h-5" />,
    href: "https://linkedin.com",
    label: "LinkedIn",
  },
  {
    icon: <YoutubeIcon className="w-5 h-5" />,
    href: "https://youtube.com",
    label: "YouTube",
  },
  {
    icon: <GithubIcon className="w-5 h-5" />,
    href: "https://github.com",
    label: "GitHub",
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-slate-50/95 backdrop-blur-xl border-t border-slate-200/90 font-['Manrope']">
      {/* Gradient top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400/30 to-transparent blur-sm" />

      {/* Subtle glass overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-block mb-5 group">
              <img
                src={Logo}
                alt={companyInfo.name}
                className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-slate-900 text-sm leading-relaxed mb-6 max-w-xs">
              {companyInfo.description ??
                "We craft premium digital experiences that elevate brands and drive growth through innovative design and cutting-edge technology."}
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="relative flex items-center justify-center w-9 h-9 rounded-lg
                             bg-white border border-slate-200/90 shadow-sm
                             text-slate-900 transition-all duration-300
                             hover:text-indigo-600 hover:border-indigo-300
                             hover:bg-indigo-50 hover:shadow-[0_4px_14px_rgba(99,102,241,0.18)]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="text-slate-900 font-semibold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-slate-900 text-sm
                               transition-colors duration-300 hover:text-indigo-600"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h3 className="text-slate-900 font-semibold text-sm uppercase tracking-wider mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-slate-900 text-sm
                               transition-colors duration-300 hover:text-indigo-600"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-slate-900 font-semibold text-sm uppercase tracking-wider mb-5">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="group flex items-start gap-3 text-slate-900 text-sm
                             transition-colors duration-300 hover:text-indigo-600"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{contactInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="group flex items-start gap-3 text-slate-900 text-sm
                             transition-colors duration-300 hover:text-indigo-600"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{contactInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contactInfo.whatsapp?.replace(/[^0-9]/g, "") ?? ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-slate-900 text-sm
                             transition-colors duration-300 hover:text-cyan-600"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    WhatsApp: {contactInfo.whatsapp ?? contactInfo.phone}
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-slate-900 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{contactInfo.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="mt-14 mb-6 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs">
          <p>&copy; 2024 RK Vertex. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with
            <Heart className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600 animate-pulse" />
            by
            <span className="text-indigo-600 font-medium">RK Vertex</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
