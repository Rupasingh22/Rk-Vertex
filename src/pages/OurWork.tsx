import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  Globe,
  Layers,
  Lock,
  Sparkles,
} from "lucide-react";
import { ourWorkProjects, type WorkProject } from "../data/ourWork";
import SectionHeading from "../components/ui/SectionHeading";
import LiveWebsitePreview from "../components/ui/LiveWebsitePreview";

const isValidLiveUrl = (url: string): boolean =>
  url.startsWith("https://") || url.startsWith("http://");

const formatDisplayHost = (url: string): string => {
  if (!isValidLiveUrl(url)) return "preview.rkvertex.com";
  try {
    return new URL(url).hostname;
  } catch {
    return "preview.rkvertex.com";
  }
};

const LIVE_HOMEPAGE_PREVIEWS: Record<string, string> = {
  "rk-online-supermarket.vercel.app":
    "/images/previews/rk-online-supermarket-vercel-app.jpg",
  "rk-jewellery-marketplace.vercel.app":
    "/images/previews/rk-jewellery-marketplace-vercel-app.jpg",
  "rk-home-furniture-marketplace.vercel.app":
    "/images/previews/rk-home-furniture-marketplace-vercel-app.jpg",
  "rk-automobile-marketplace.vercel.app":
    "/images/previews/rk-automobile-marketplace-vercel-app.jpg",
  "rk-fashion-lifestyle-marketplace.vercel.app":
    "/images/previews/rk-fashion-lifestyle-marketplace-vercel-app.jpg",
  "rk-beauty-personal-care-marketplace.vercel.app":
    "/images/previews/rk-beauty-personal-care-marketplace-vercel-app.jpg",
  "rk-sports-fitness-marketplace.vercel.app":
    "/images/previews/rk-sports-fitness-marketplace-vercel-app.jpg",
  "rk-books-stationery-marketplace.vercel.app":
    "/images/previews/rk-books-stationery-marketplace-vercel-app.jpg",
  "rk-adoption.vercel.app": "/images/previews/rk-adoption-vercel-app.jpg",
  "rk-tours-xi.vercel.app": "/images/previews/rk-tours-xi-vercel-app.jpg",
  "rk-west-to-worth.vercel.app":
    "/images/previews/rk-west-to-worth-vercel-app.jpg",
  "rk-hotel-phi.vercel.app": "/images/previews/rk-hotel-phi-vercel-app.jpg",
  "rk-ngo.vercel.app": "/images/previews/rk-ngo-vercel-app.jpg",
  "rk-rental.vercel.app": "/images/previews/rk-rental-vercel-app.jpg",
  "rk-food-ten.vercel.app": "/images/previews/rk-food-ten-vercel-app.jpg",
};

const getLivePreviewSrc = (liveUrl: string): string | null => {
  const host = formatDisplayHost(liveUrl);
  return LIVE_HOMEPAGE_PREVIEWS[host] ?? null;
};

interface ProjectShowcaseRowProps {
  project: WorkProject;
  index: number;
}

const ProjectShowcaseRow: React.FC<ProjectShowcaseRowProps> = ({
  project,
  index,
}) => {
  const hasLiveUrl = isValidLiveUrl(project.liveUrl);
  const displayHost = formatDisplayHost(project.liveUrl);
  const previewSrc = getLivePreviewSrc(project.liveUrl);
  const projectNumber = String(index + 1).padStart(2, "0");
  const isContentFirstOnDesktop = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="group relative rounded-3xl border border-slate-200/90 bg-white backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:border-indigo-300 hover:shadow-[0_24px_60px_rgba(15,23,42,0.08),0_0_30px_rgba(99,102,241,0.1)] transition-all duration-500"
    >
      {/* Subtle top shimmer line */}
      <div className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-60 group-hover:via-cyan-500/70 group-hover:opacity-100 transition-all duration-500" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Live Project Details */}
        <div
          className={`lg:col-span-5 space-y-5 ${
            isContentFirstOnDesktop ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {/* Number & Category */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-['Manrope'] font-semibold text-cyan-600 tracking-wider">
              PROJECT {projectNumber}
            </span>
            <span className="h-3 w-px bg-slate-300" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80">
              <Layers className="w-3.5 h-3.5" />
              <span>{project.category}</span>
            </span>
          </div>

          {/* Name & Title */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight group-hover:text-indigo-700 transition-colors">
              {project.name}
            </h3>
            <p className="text-base font-medium text-indigo-600 mt-1.5">
              {project.title}
            </p>
          </div>

          {/* Description */}
          <p className="text-slate-900 text-sm sm:text-base leading-relaxed font-light">
            {project.description}
          </p>

          {/* Technologies Used */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
              Technologies Used
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80 hover:border-indigo-300 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Visit Live Website CTA */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            {hasLiveUrl ? (
              <>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/45 hover:scale-[1.02] transition-all duration-300"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <span className="inline-flex items-center gap-2 text-xs font-['Manrope'] text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
                  <span className="truncate max-w-[200px]">{displayHost}</span>
                </span>
              </>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-400 bg-slate-100 border border-slate-200 cursor-not-allowed"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
                <span className="text-xs text-slate-500">
                  Live URL coming soon
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Live Website Preview */}
        <div
          className={`lg:col-span-7 ${
            isContentFirstOnDesktop ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <div className="relative rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.10)] ring-1 ring-slate-900/5 group-hover:border-indigo-300/90 group-hover:shadow-[0_24px_60px_rgba(79,70,229,0.14)] transition-all duration-500">
            {/* Browser Window Top Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200/90 bg-slate-50/95">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
              </div>

              <div className="flex-1 max-w-sm mx-auto flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200/90 text-[11px] font-['Manrope'] text-slate-900 shadow-2xs min-w-0">
                <Lock className="w-3 h-3 text-emerald-600 shrink-0" />
                <span className="truncate">{displayHost}</span>
              </div>

              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${displayHost} in a new tab`}
                  title={`Open ${displayHost}`}
                  className="p-1 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
            </div>

            {/* Live Homepage Preview Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Preview of ${displayHost} — click to visit live website`}
                  className="block w-full h-full relative group/preview"
                >
                  <LiveWebsitePreview
                    key={project.liveUrl}
                    url={project.liveUrl}
                    title={displayHost}
                    fallbackImage={previewSrc ?? undefined}
                    loading={index < 2 ? "eager" : "lazy"}
                    className="transition-transform duration-700 ease-out group-hover/preview:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300" />
                  <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/85 backdrop-blur-md text-white text-xs font-medium shadow-lg opacity-0 translate-y-1 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 transition-all duration-300">
                    <span>Open Live Site</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              ) : (
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/60">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 mb-4 shadow-xs">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mb-1">
                    {displayHost}
                  </div>
                  <p className="text-xs text-slate-500 max-w-xs leading-relaxed mb-4">
                    A static homepage snapshot is unavailable because this live
                    deployment does not return a rendered HTML page directly.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const SLIDE_INTERVAL_MS = 5000;

const livePreviewProjects = ourWorkProjects.filter((project) =>
  isValidLiveUrl(project.liveUrl),
);

const HeroLivePreviewSlideshow: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (livePreviewProjects.length <= 1) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % livePreviewProjects.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (livePreviewProjects.length <= 1) return;

    const nextIndex = (activeIndex + 1) % livePreviewProjects.length;
    const nextPreviewSrc = getLivePreviewSrc(
      livePreviewProjects[nextIndex].liveUrl,
    );
    if (nextPreviewSrc) {
      const img = new Image();
      img.src = nextPreviewSrc;
    }
  }, [activeIndex]);

  const currentProject = livePreviewProjects[activeIndex];
  if (!currentProject) return null;

  const displayHost = formatDisplayHost(currentProject.liveUrl);
  const previewSrc = getLivePreviewSrc(currentProject.liveUrl);

  return (
    <div className="relative w-full">
      <div className="relative rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.10)] ring-1 ring-slate-900/5">
        {/* Browser Window Top Bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200/90 bg-slate-50/95">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          </div>

          <div className="flex-1 max-w-sm mx-auto flex items-center justify-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200/90 text-[11px] font-['Manrope'] text-slate-900 shadow-2xs min-w-0">
            <Lock className="w-3 h-3 text-emerald-600 shrink-0" />
            <span className="truncate">{displayHost}</span>
          </div>

          <a
            href={currentProject.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${displayHost} in a new tab`}
            title={`Open ${displayHost}`}
            className="p-1 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Live Homepage Preview Viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <AnimatePresence mode="wait">
            <motion.a
              key={`${currentProject.id}-${activeIndex}`}
              href={currentProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Preview of ${displayHost} — click to visit live website`}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="block w-full h-full relative group/preview"
            >
              <LiveWebsitePreview
                key={currentProject.liveUrl}
                url={currentProject.liveUrl}
                title={displayHost}
                fallbackImage={previewSrc ?? undefined}
                loading="eager"
                className="transition-transform duration-700 ease-out group-hover/preview:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300" />
              <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/85 backdrop-blur-md text-white text-xs font-medium shadow-lg opacity-0 translate-y-1 group-hover/preview:opacity-100 group-hover/preview:translate-y-0 transition-all duration-300">
                <span>Open Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </motion.a>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const OurWork: React.FC = () => {
  return (
    <div className="font-['Manrope'] relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-0 pb-16 md:pb-20 lg:pb-2">
        {/* Gradient Mesh Background */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-90" />

        {/* Decorative Floating Orbs */}
        <div className="absolute top-10 left-[10%] w-72 h-72 rounded-full bg-indigo-400/15 blur-[120px] animate-float pointer-events-none" />
        <div className="absolute bottom-5 right-[15%] w-96 h-96 rounded-full bg-purple-400/12 blur-[130px] animate-float-delayed pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-sky-400/10 blur-[150px] animate-float-slow pointer-events-none" />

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
        <div className="relative z-10 section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side */}
            <div className="lg:col-span-6 text-center lg:text-left">
              {/* Badge */}
              <motion.span
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 mb-6 px-5 py-2 text-xs font-semibold tracking-wider uppercase rounded-full bg-indigo-50/90 text-indigo-700 border border-indigo-200/80 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                <span>Selected Portfolio</span>
              </motion.span>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-slate-900"
              >
                <span className="text-slate-900">Our </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 font-extrabold">
                  Work
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg md:text-xl text-slate-900 max-w-3xl mx-auto lg:mx-0 leading-relaxed font-light"
              >
                Explore our collection of thoughtfully crafted website projects,
                where creativity meets innovation and every detail is designed
                with purpose. From elegant business websites to powerful
                e-commerce experiences, each project reflects our commitment to
                exceptional design, seamless functionality, modern technology,
                and meaningful digital growth. We don't just build websites; we
                create impactful digital experiences that help ambitious brands
                stand out, connect with their audience, and turn their vision
                into reality.{" "}
              </motion.p>
            </div>

            {/* Right Side – Automatic Live Project Slideshow */}
            <div className="lg:col-span-6">
              <HeroLivePreviewSlideshow />
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#fcfcfd] to-transparent pointer-events-none" />
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. TWO-COLUMN PORTFOLIO PROJECTS
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Case Studies"
            title="Websites Built **For Impact**"
            subtitle="A showcase of custom web experiences designed and engineered by RK Vertex — presented one project at a time."
          />

          <div className="flex flex-col space-y-12 sm:space-y-16 lg:space-y-20">
            {ourWorkProjects.map((project, index) => (
              <ProjectShowcaseRow
                key={`${project.id}-${index}`}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. CALL TO ACTION SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 bg-slate-50/85">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-slate-200/90 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/70 p-10 sm:p-14 backdrop-blur-xl shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
            <span>Start Your Project</span>
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Ready to Build Your Next{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600">
              Website?
            </span>
          </h2>

          <p className="text-slate-900 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed font-light">
            Partner with RK Vertex to design and launch a high-performing
            website tailored to your brand, audience, and business goals.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-600/25 transition-all hover:scale-105"
            >
              <span>Discuss Your Website Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-700 shadow-xs transition-all"
            >
              <span>Explore Our Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurWork;
