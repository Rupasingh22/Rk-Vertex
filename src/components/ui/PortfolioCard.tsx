import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioProject } from "../../data/portfolio";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PortfolioCardProps extends PortfolioProject {
  index?: number;
}

// ─── Category Badge Colors ───────────────────────────────────────────────────

const categoryColors: Record<string, string> = {
  website:
    "bg-indigo-50/95 text-indigo-700 border-indigo-200",
  ecommerce:
    "bg-purple-50/95 text-purple-700 border-purple-200",
  application:
    "bg-cyan-50/95 text-cyan-700 border-cyan-200",
  design:
    "bg-violet-50/95 text-violet-700 border-violet-200",
};

// ─── Component ───────────────────────────────────────────────────────────────

const PortfolioCard: React.FC<PortfolioCardProps> = ({
  title,
  category,
  description,
  image,
  link,
  tags,
  index = 0,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [imageError, setImageError] = useState(false);

  const badgeClass =
    categoryColors[category] || categoryColors.website;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      className="glass-card group overflow-hidden p-0 hover:border-indigo-300 hover:shadow-[0_20px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(99,102,241,0.12)] transition-all duration-300"
    >
      {/* Image Area */}
      <div className="relative h-56 overflow-hidden">
        {/* Gradient Fallback / Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-slate-100" />

        {/* Project Image */}
        {!imageError && (
          <motion.img
            src={image}
            alt={title}
            onError={() => setImageError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300" />

        {/* Category Badge */}
        <span
          className={`absolute top-3.5 left-3.5 inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full border backdrop-blur-md ${badgeClass}`}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>

        {/* Hover Reveal: View Project Button */}
        <motion.a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/55 backdrop-blur-xs"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/35 hover:shadow-indigo-500/55 hover:scale-105 transition-all duration-200">
            View Project
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </motion.a>
      </div>

      {/* Content Area */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors duration-300">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-slate-100 text-slate-600 border border-slate-200/80"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioCard;
