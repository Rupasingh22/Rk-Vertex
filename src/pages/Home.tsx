import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Palette,
  ArrowRight,
  ArrowUpRight,
  Code2,
  PenTool,
  CheckCircle2,
  Rocket,
  Sparkles,
  Shield,
  Clock,
  Users,
  Search,
  ChevronRight,
  Star,
  ExternalLink,
  Laptop,
  Zap,
} from "lucide-react";
import { companyInfo, processSteps, whyChooseUs } from "../data/company";
import { portfolioProjects } from "../data/portfolio";
import SectionHeading from "../components/ui/SectionHeading";
import TypewriterText from "../components/ui/TypewriterText";

const DESKTOP_PREVIEW_WIDTH = 1280;

const LiveWebsitePreview: React.FC<{
  url: string;
  title: string;
  fallbackImage: string;
}> = ({ url, title, fallbackImage }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(0.3);
  const [iframeHeight, setIframeHeight] = useState<number>(747);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [iframeError, setIframeError] = useState<boolean>(false);
  const [fallbackError, setFallbackError] = useState<boolean>(false);

  const isValidUrl = url.startsWith("https://") || url.startsWith("http://");

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const nextScale = width / DESKTOP_PREVIEW_WIDTH;
      setScale(nextScale);
      setIframeHeight(Math.ceil(height / nextScale));
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      {/* Existing image fallback if preview is blocked/invalid, or loading placeholder */}
      {iframeError || !isValidUrl ? (
        !fallbackError ? (
          <img
            src={fallbackImage}
            alt={title}
            onError={() => setFallbackError(true)}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500 pointer-events-none">
            <div className="w-36 h-36 rounded-full border border-indigo-200 bg-gradient-to-tr from-indigo-100/70 to-cyan-100/70 flex items-center justify-center">
              <Laptop className="w-12 h-12 text-indigo-500" />
            </div>
          </div>
        )
      ) : (
        !isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500 pointer-events-none">
            <div className="w-36 h-36 rounded-full border border-indigo-200 bg-gradient-to-tr from-indigo-100/70 to-cyan-100/70 flex items-center justify-center">
              <Laptop className="w-12 h-12 text-indigo-500" />
            </div>
          </div>
        )
      )}

      {/* Live embedded homepage preview */}
      {isValidUrl && !iframeError && (
        <iframe
          src={url}
          title={`Live preview of ${title}`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
          aria-hidden="true"
          onLoad={() => setIsLoaded(true)}
          onError={() => setIframeError(true)}
          style={{
            width: `${DESKTOP_PREVIEW_WIDTH}px`,
            height: `${iframeHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
          className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-500 pointer-events-none ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredProjects =
    activeCategory === "all"
      ? portfolioProjects.slice(0, 6)
      : portfolioProjects
          .filter((p) => p.category === activeCategory)
          .slice(0, 6);

  return (
    <div className="relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[950px] h-[520px] rounded-full bg-gradient-to-tr from-indigo-400/12 via-purple-400/10 to-sky-400/10 blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-purple-400/10 blur-[110px] pointer-events-none animate-float-slow" />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-sky-400/10 blur-[130px] pointer-events-none animate-float-delayed" />

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50/90 border border-indigo-200/80 text-indigo-700 text-xs sm:text-sm font-semibold mb-6 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-cyan-600" />
                <span>Design. Develop. Elevate.</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
              </motion.div>

              {/* Main Headline with Typewriter Rotating Phrases */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6"
              >
                We Craft{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 font-extrabold">
                  Digital
                </span>{" "}
                Experiences
                <span className="block mt-2 sm:mt-3 text-2xl sm:text-4xl lg:text-5xl font-semibold min-h-[1.25em]">
                  <TypewriterText
                    phrases={[
                      "Websites That Inspire.",
                      "Applications That Perform.",
                      "Designs That Define Brands.",
                      "Digital Solutions That Grow Businesses.",
                    ]}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 font-extrabold"
                  />
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-['Manrope'] text-base sm:text-lg lg:text-xl text-slate-900 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8 font-light"
              >
                We specialize in building modern websites, powerful web and
                mobile applications, and creative graphic designs. By combining
                innovative technology with thoughtful design, we help businesses
                strengthen their digital presence, connect with customers, and
                turn ideas into lasting success.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12"
              >
                <Link
                  to="/services"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_8px_25px_rgba(99,102,241,0.3)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-slate-800 bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-700 shadow-sm transition-all duration-300 flex items-center justify-center gap-2 group backdrop-blur-md"
                >
                  <span>Start Your Project</span>
                  <Sparkles className="w-4 h-4 text-indigo-600 transition-transform duration-300 group-hover:rotate-12" />
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    50+
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Projects Delivered
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    100%
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Custom Crafted
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    24/7
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    Client Support
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Visual Tech Composition */}
            <div className="lg:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="relative mx-auto max-w-md lg:max-w-none"
              >
                {/* Central Glass Showcase Card */}
                <div className="relative rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(15,23,42,0.08)] overflow-hidden">
                  {/* Subtle top shimmer bar */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400" />

                  {/* Window Controls */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-xs text-slate-500 font-mono tracking-wider">
                      rk-vertex.studio // v2.0
                    </span>
                  </div>

                  {/* Visual Studio Feed */}
                  <div className="space-y-4">
                    {/* Item 1: Web Engine */}
                    <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center justify-between hover:border-indigo-300 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600">
                          <Globe className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            Web Development
                          </div>
                          <div className="text-xs text-slate-500">
                            Next-gen responsive platforms
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Live
                      </span>
                    </div>

                    {/* Item 2: Mobile Apps */}
                    <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center justify-between hover:border-cyan-300 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200/80 flex items-center justify-center text-cyan-600">
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            App Engineering
                          </div>
                          <div className="text-xs text-slate-500">
                            Cross-platform iOS & Android
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                        Active
                      </span>
                    </div>

                    {/* Item 3: Creative Graphic Design */}
                    <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 flex items-center justify-between hover:border-purple-300 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-200/80 flex items-center justify-center text-purple-600">
                          <Palette className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            Brand & Graphic Identity
                          </div>
                          <div className="text-xs text-slate-500">
                            Logo systems, banners & 3D art
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                        Vector
                      </span>
                    </div>
                  </div>

                  {/* Interactive Terminal Bar */}
                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                      <span>Ready for new client briefs</span>
                    </div>
                    <Link
                      to="/contact"
                      className="text-cyan-600 hover:text-cyan-700 font-medium inline-flex items-center gap-1 group"
                    >
                      Book consultation
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Floating Micro Badge 1 (Top Right) */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-6 -right-4 sm:-right-8 px-4 py-2.5 rounded-xl bg-white/95 border border-indigo-200/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(99,102,241,0.14)] flex items-center gap-3 hidden sm:flex"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900">
                      High Performance
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Sub-second load times
                    </div>
                  </div>
                </motion.div>

                {/* Floating Micro Badge 2 (Bottom Left) */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute -bottom-6 -left-4 sm:-left-8 px-4 py-2.5 rounded-xl bg-white/95 border border-cyan-200/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(6,182,212,0.14)] flex items-center gap-3 hidden sm:flex"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600">
                    <Star className="w-4 h-4 fill-cyan-500 text-cyan-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-900">
                      Pixel Precision
                    </div>
                    <div className="text-[10px] text-slate-500">
                      Award-grade UX craft
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. ABOUT PREVIEW SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 rounded-full bg-indigo-50 border border-indigo-200/80 mb-4">
                Who We Are
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
                We Turn Ideas Into{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600">
                  Powerful Digital Solutions
                </span>
              </h2>

              <p className="font-['Manrope'] text-slate-700 text-base sm:text-lg leading-relaxed mb-6 font-light">
                {companyInfo.description}
              </p>

              <p className="font-['Manrope'] text-slate-900 text-sm sm:text-base leading-relaxed mb-8">
                From responsive websites and scalable applications to creative
                brand visuals, we combine creativity with technical expertise to
                deliver customized digital experiences that help businesses grow
                and stand out.{" "}
              </p>

              {/* Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      Modern Engineering
                    </div>
                    <div className="text-xs text-slate-500">
                      TypeScript, React & scalable APIs
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      User-Centered Design
                    </div>
                    <div className="text-xs text-slate-500">
                      Intuitive layouts designed to convert
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-cyan-600 group"
              >
                <span>Read our full agency story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right Visual Stats Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl p-8 sm:p-10 border border-slate-200/90 bg-white/80 backdrop-blur-xl shadow-sm">
                <div className="grid grid-cols-2 gap-6">
                  {/* Card 1 */}
                  <div className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:shadow-[0_10px_25px_rgba(99,102,241,0.1)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200/60 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                      50+
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900">
                      Digital Solutions Shipped
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-cyan-300 hover:shadow-[0_10px_25px_rgba(6,182,212,0.1)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-200/60 flex items-center justify-center text-cyan-600 mb-4 group-hover:scale-110 transition-transform">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                      30+
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900">
                      Satisfied Clients
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-purple-300 hover:shadow-[0_10px_25px_rgba(139,92,246,0.1)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200/60 flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                      99.8%
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900">
                      On-Time Milestones
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:shadow-[0_10px_25px_rgba(99,102,241,0.1)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200/60 flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                      <Star className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                      5.0
                    </div>
                    <div className="text-xs sm:text-sm text-slate-900">
                      Average Review Score
                    </div>
                  </div>
                </div>

                {/* Bottom Trust Tag */}
                <div className="mt-6 pt-6 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                  <span>Registered & Dedicated Studio</span>
                  <span className="text-indigo-600 font-medium">
                    Global Standards
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. SERVICES PREVIEW SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="font-['Manrope'] relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="What We Do"
            title="Innovative Digital Solutions Built Around Your **Business**"
            subtitle="We deliver customized digital solutions focused on website development, web and mobile application development, and creative graphic design."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Website Development */}
            <div className="group relative rounded-2xl border border-slate-200/90 bg-white p-8 shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:border-indigo-300 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(99,102,241,0.12)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                  <Globe className="w-7 h-7" />
                </div>

                <div className="text-xs font-semibold text-indigo-600 tracking-wider uppercase mb-2">
                  Web Architecture
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-700 transition-colors">
                  Website Development
                </h3>

                <p className="text-slate-900 text-sm leading-relaxed mb-6 font-light">
                  From professional business websites to advanced e-commerce
                  platforms, we develop custom, responsive, and high-performance
                  websites tailored to your business goals.{" "}
                </p>
                {/* Subcategories list */}
                <div className="space-y-2 mb-8">
                  <Link
                    to="/services/website-development/normal"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80 hover:bg-indigo-50/70 hover:border-indigo-300 text-xs text-slate-700 transition-all"
                  >
                    <span>1. Normal Business Websites</span>
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-600" />
                  </Link>

                  <Link
                    to="/services/website-development/ecommerce"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80 hover:bg-indigo-50/70 hover:border-indigo-300 text-xs text-slate-700 transition-all"
                  >
                    <span>2. E-commerce Online Stores</span>
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-600" />
                  </Link>
                </div>
              </div>

              <Link
                to="/services/website-development/normal"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors group-hover:translate-x-1"
              >
                <span>Discover Web Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 2: Application Development */}
            <div className="group relative rounded-2xl border border-slate-200/90 bg-white p-8 shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:border-cyan-300 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(6,182,212,0.12)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
                  <Smartphone className="w-7 h-7" />
                </div>

                <div className="text-xs font-semibold text-cyan-600 tracking-wider uppercase mb-2">
                  Mobile & Cloud
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-cyan-700 transition-colors">
                  Application Development
                </h3>

                <p className="text-slate-900 text-sm leading-relaxed mb-6 font-light">
                  We develop powerful, scalable applications for Android, iOS,
                  and web platforms, combining modern technologies, seamless
                  functionality, and secure architecture to meet your business
                  needs.{" "}
                </p>
                {/* Subcategories list */}
                <div className="space-y-2 mb-8">
                  <div className="p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80 text-xs text-slate-700 flex items-center justify-between">
                    <span>Android & iOS Native Apps</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80 text-xs text-slate-700 flex items-center justify-between">
                    <span>Custom SaaS & Web Dashboards</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  </div>
                </div>
              </div>

              <Link
                to="/services/application-development"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:text-cyan-700 transition-colors group-hover:translate-x-1"
              >
                <span>Discover App Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 3: Graphic Design */}
            <div className="group relative rounded-2xl border border-slate-200/90 bg-white p-8 shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:border-purple-300 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(139,92,246,0.12)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
                  <Palette className="w-7 h-7" />
                </div>

                <div className="text-xs font-semibold text-purple-600 tracking-wider uppercase mb-2">
                  Visual Identity
                </div>

                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-purple-700 transition-colors">
                  Graphic Design
                </h3>

                <p className="text-slate-900 text-sm leading-relaxed mb-6 font-light">
                  Creative brand identities, professional logo designs,
                  promotional banners, and engaging visual assets designed to
                  strengthen your brand identity and make a lasting
                  impression.{" "}
                </p>
                {/* Subcategories list */}
                <div className="space-y-2 mb-8">
                  <Link
                    to="/services/graphic-design/logo"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80 hover:bg-purple-50/70 hover:border-purple-300 text-xs text-slate-700 transition-all"
                  >
                    <span>1. Custom Logo Design</span>
                    <ChevronRight className="w-3.5 h-3.5 text-purple-600" />
                  </Link>

                  <Link
                    to="/services/graphic-design/banner"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50/90 border border-slate-200/80 hover:bg-purple-50/70 hover:border-purple-300 text-xs text-slate-700 transition-all"
                  >
                    <span>2. Promotional Banner Design</span>
                    <ChevronRight className="w-3.5 h-3.5 text-purple-600" />
                  </Link>
                </div>
              </div>

              <Link
                to="/services/graphic-design/logo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors group-hover:translate-x-1"
              >
                <span>Discover Design Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. WHY CHOOSE US SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="font-['Manrope'] relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="The RK Vertex Advantage"
            title="Why Businesses Choose **RK Vertex**"
            subtitle="We combine innovative technology, creative design, and development expertise to deliver impactful digital solutions that strengthen your brand and drive business growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item, idx) => {
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-indigo-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07),0_0_20px_rgba(99,102,241,0.1)] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-50 to-cyan-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 mb-5 group-hover:scale-110 group-hover:text-cyan-600 transition-all">
                    {idx === 0 && <Users className="w-6 h-6" />}
                    {idx === 1 && <PenTool className="w-6 h-6" />}
                    {idx === 2 && <Clock className="w-6 h-6" />}
                    {idx === 3 && <Sparkles className="w-6 h-6" />}
                    {idx === 4 && <Shield className="w-6 h-6" />}
                    {idx === 5 && <Star className="w-6 h-6" />}
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-slate-900 text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. OUR WORK / PORTFOLIO PREVIEW
         ───────────────────────────────────────────────────────────── */}
      <section className="font-['Manrope'] relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="font-['Manrope'] flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-['Manrope'] inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 rounded-full bg-indigo-50 border border-indigo-200/80 mb-4">
                Selected Work
              </span>
              <h2 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
                Explore Our Work & Creative Projects
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="font-['Manrope'] flex flex-wrap items-center gap-2">
              {[
                { id: "all", label: "All Projects" },
                { id: "website", label: "Websites" },
                { id: "ecommerce", label: "E-commerce" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`font-['Manrope'] px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === tab.id
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25"
                      : "bg-slate-100 text-slate-900 hover:text-indigo-600 hover:bg-slate-200/70 border border-slate-200/80"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <div className="font-['Manrope'] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:border-indigo-300 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(99,102,241,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Area with Gradient & Mockup Placeholder */}
                <div className="relative h-56 bg-gradient-to-br from-indigo-50 via-slate-50 to-purple-50 p-6 flex flex-col justify-between overflow-hidden border-b border-slate-200/70">
                  <div className="flex items-center justify-between z-10">
                    <span className="font-['Manrope'] px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/95 text-indigo-700 backdrop-blur-md border border-indigo-200/80 shadow-xs">
                      {project.category}
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-['Manrope'] w-9 h-9 rounded-full bg-white/95 hover:bg-indigo-50 text-indigo-600 flex items-center justify-center backdrop-blur-md border border-slate-200/80 shadow-xs transition-colors"
                      aria-label={`View demo for ${project.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Live Website Preview */}
                  <LiveWebsitePreview
                    key={project.link}
                    url={project.link}
                    title={project.title}
                    fallbackImage={project.image}
                  />

                  <div className="z-10">
                    <span className="text-[11px] text-slate-500 font-['Manrope']">
                      Placeholder Demo Link: {project.link}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <h3 className="font-['Manrope'] text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-['Manrope'] text-slate-900 text-sm leading-relaxed mb-5 line-clamp-2 font-light">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="font-['Manrope'] flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-['Manrope'] px-2.5 py-1 text-[11px] font-medium rounded-md bg-slate-100 text-slate-900 border border-slate-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Demo Link Button */}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-['Manrope'] inline-flex items-center gap-2 text-xs font-semibold text-cyan-600 hover:text-cyan-700 group-hover:underline"
                  >
                    <span className="font-['Manrope']">
                      View Project Preview
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/services"
              className="font-['Manrope'] inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-slate-800 bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-700 shadow-sm transition-all"
            >
              <span className="font-['Manrope']">
                Explore All Service Demos
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. WORK PROCESS SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className=" font-['Manrope'] relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="How We Work"
            title="Our 5-Step **Development Process**"
            subtitle="A streamlined, transparent, and collaborative approach that transforms your ideas into high-quality digital solutions, from initial planning to successful launch."
          />

          <div className="relative mt-16">
            {/* Desktop Center Connector Line */}
            <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-0.5 -translate-x-1/2 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 opacity-30" />

            <div className="space-y-12 lg:space-y-16">
              {processSteps.map((step, idx) => {
                const isEven = idx % 2 === 1;

                return (
                  <div
                    key={step.step}
                    className={`relative flex flex-col ${
                      isEven ? "lg:flex-row-reverse" : "lg:flex-row"
                    } items-center gap-8 lg:gap-16`}
                  >
                    {/* Content Box */}
                    <div className="w-full lg:w-1/2">
                      <div
                        className={`p-8 rounded-2xl border border-slate-200/90 bg-white shadow-sm hover:border-indigo-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07),0_0_20px_rgba(99,102,241,0.1)] transition-all ${
                          isEven ? "lg:text-right" : "lg:text-left"
                        }`}
                      >
                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-3 border border-indigo-200/80 ${
                            isEven ? "lg:ml-auto" : ""
                          }`}
                        >
                          <span>Step 0{step.step}</span>
                        </div>

                        <h4 className="text-2xl font-bold text-slate-900 mb-3">
                          {step.title}
                        </h4>

                        <p className="text-slate-900 text-sm sm:text-base leading-relaxed font-light">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Step Icon / Circle Indicator */}
                    <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold text-xl shadow-[0_8px_25px_rgba(99,102,241,0.3)] shrink-0 border border-indigo-400/30">
                      {idx === 0 && <Search className="w-7 h-7" />}
                      {idx === 1 && <PenTool className="w-7 h-7" />}
                      {idx === 2 && <Code2 className="w-7 h-7" />}
                      {idx === 3 && <CheckCircle2 className="w-7 h-7" />}
                      {idx === 4 && <Rocket className="w-7 h-7" />}
                    </div>

                    {/* Empty Space for Grid Balance on Desktop */}
                    <div className="hidden lg:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          7. FINAL CALL TO ACTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-slate-200/80">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/50 to-slate-50 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-gradient-to-r from-indigo-300/20 to-sky-300/20 blur-[140px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl p-10 sm:p-16 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-cyan-700 rounded-full bg-cyan-50 border border-cyan-200/80 mb-6">
            Start Your Journey
          </span>

          <h2 className="font-['Manrope'] text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
            Let's Build Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 font-extrabold">
              Amazing Together
            </span>
          </h2>

          <p className="font-['Manrope'] text-slate-900 text-base sm:text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Have a project in mind, an idea to validate, or want to revamp your
            digital presence? We are ready to engineer your vision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-9 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_8px_25px_rgba(99,102,241,0.3)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <span>Get In Touch With Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 hover:border-indigo-300 hover:text-indigo-700 shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Review Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
