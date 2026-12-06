import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe,
  Smartphone,
  Palette,
  Code2,
  PenTool,
  Layers,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

// ─── Icon Map ────────────────────────────────────────────────────────────────

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  Palette,
  Code2,
  PenTool,
  Layers,
};

// ─── Types ───────────────────────────────────────────────────────────────────

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  index: number;
}

// ─── Component ───────────────────────────────────────────────────────────────

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  href,
  index,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const IconComponent = iconMap[icon];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: "easeOut",
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3 },
      }}
      className="glass-card group cursor-pointer overflow-hidden"
    >
      {/* Top subtle highlight shimmer */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent group-hover:via-cyan-400/60 transition-all duration-500" />

      {/* Hover border glow overlay */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-indigo-500/40 shadow-[0_0_35px_rgba(99,102,241,0.25)]" />

      {/* Icon */}
      <div className="relative mb-6 w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/35 border border-indigo-400/20 group-hover:scale-105 transition-transform duration-300">
        {IconComponent ? (
          <IconComponent className="w-7 h-7 text-white" />
        ) : (
          <Globe className="w-7 h-7 text-white" />
        )}
      </div>

      {/* Content */}
      <h3 className="relative text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-700 transition-colors duration-300">
        {title}
      </h3>
      <p className="relative text-sm text-slate-600 leading-relaxed mb-6 font-light">
        {description}
      </p>

      {/* Link */}
      <a
        href={href}
        className="relative inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 group-hover:text-cyan-600 transition-colors duration-300"
      >
        <span>Learn More</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </motion.div>
  );
};

export default ServiceCard;
