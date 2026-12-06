import { motion } from "framer-motion";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
}

// ─── Component ───────────────────────────────────────────────────────────────

const PageHero: React.FC<PageHeroProps> = ({ title, subtitle, badge }) => {
  // Split title on words wrapped in ** to apply gradient styling
  const renderTitle = () => {
    const parts = title.split(/\*\*(.*?)\*\*/);
    if (parts.length === 1) return title;

    return parts.map((part, i) =>
      i % 2 === 1 ? (
        <span
          key={i}
          className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300 font-extrabold drop-shadow-[0_0_30px_rgba(99,102,241,0.35)]"
        >
          {part}
        </span>
      ) : (
        <span key={i} className="text-white">
          {part}
        </span>
      )
    );
  };

  return (
<section className="relative overflow-hidden pt-0 pb-16 md:pb-20 lg:pb-2">  
        {/* Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-60" />

      {/* Decorative Floating Orbs */}
      <div className="absolute top-10 left-[10%] w-72 h-72 rounded-full bg-indigo-600/15 blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-5 right-[15%] w-96 h-96 rounded-full bg-purple-600/12 blur-[130px] animate-float-delayed pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-cyan-500/10 blur-[150px] animate-float-slow pointer-events-none" />

      {/* Small Accent Orbs */}
      <motion.div
        className="absolute top-28 right-[25%] w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
        animate={{
          y: [0, -15, 0],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-28 left-[20%] w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)]"
        animate={{
          y: [0, -10, 0],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute top-1/3 left-[70%] w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.8)]"
        animate={{
          y: [0, -12, 0],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        {/* Badge */}
        {badge && (
          <motion.span
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-5 py-2 text-xs font-semibold tracking-wider uppercase rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-cyan-500/15 text-indigo-300 border border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>{badge}</span>
          </motion.span>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-white"
        >
          {renderTitle()}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light"
        >
          {subtitle}
        </motion.p>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />
    </section>
  );
};

export default PageHero;
