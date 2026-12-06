import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
} from 'lucide-react';
import { companyInfo, processSteps, whyChooseUs } from '../data/company';
import { portfolioProjects } from '../data/portfolio';
import SectionHeading from '../components/ui/SectionHeading';
import TypewriterText from '../components/ui/TypewriterText';

const Home: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? portfolioProjects.slice(0, 6)
      : portfolioProjects.filter((p) => p.category === activeCategory).slice(0, 6);

  return (
    <div className="relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-8 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[950px] h-[520px] rounded-full bg-gradient-to-tr from-indigo-600/18 via-purple-600/15 to-cyan-500/12 blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-purple-600/12 blur-[110px] pointer-events-none animate-float-slow" />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none animate-float-delayed" />

        <div className="relative max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-cyan-500/15 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-semibold mb-6 shadow-[0_0_25px_rgba(99,102,241,0.2)]"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Design. Develop. Elevate.</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </motion.div>

              {/* Main Headline with Typewriter Rotating Phrases */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6"
              >
                We Craft{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300 font-extrabold">
                  Digital
                </span>{' '}
                Experiences
                <span className="block mt-2 sm:mt-3 text-2xl sm:text-4xl lg:text-5xl font-semibold min-h-[1.25em]">
                  <TypewriterText
                    phrases={[
                      'Websites That Inspire.',
                      'Applications That Perform.',
                      'Designs That Define Brands.',
                      'Digital Solutions That Grow Businesses.',
                    ]}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 font-extrabold"
                  />
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8 font-light"
              >
                We specialize in building modern websites, powerful web and mobile applications, and creative graphic designs. By combining innovative technology with thoughtful design, we help businesses strengthen their digital presence, connect with customers, and turn ideas into lasting success.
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
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_0_35px_rgba(99,102,241,0.4)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-slate-200 bg-white/[0.04] border border-white/10 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group backdrop-blur-md"
                >
                  <span>Start Your Project</span>
                  <Sparkles className="w-4 h-4 text-indigo-400 transition-transform duration-300 group-hover:rotate-12" />
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="pt-6 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0"
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">50+</div>
                  <div className="text-xs text-slate-400 mt-0.5">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">100%</div>
                  <div className="text-xs text-slate-400 mt-0.5">Custom Crafted</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">24/7</div>
                  <div className="text-xs text-slate-400 mt-0.5">Client Support</div>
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
                <div className="relative rounded-2xl border border-white/10 bg-[#060b18]/80 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
                  {/* Subtle top shimmer bar */}
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400" />

                  {/* Window Controls */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-red-500/80" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-xs text-slate-400 font-mono tracking-wider">
                      rk-vertex.studio // v2.0
                    </span>
                  </div>

                  {/* Visual Studio Feed */}
                  <div className="space-y-4">
                    {/* Item 1: Web Engine */}
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between hover:border-indigo-500/40 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                          <Globe className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">Web Development</div>
                          <div className="text-xs text-slate-400">Next-gen responsive platforms</div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Live
                      </span>
                    </div>

                    {/* Item 2: Mobile Apps */}
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between hover:border-cyan-500/40 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">App Engineering</div>
                          <div className="text-xs text-slate-400">Cross-platform iOS & Android</div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        Active
                      </span>
                    </div>

                    {/* Item 3: Creative Graphic Design */}
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-between hover:border-purple-500/40 transition-colors">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                          <Palette className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">Brand & Graphic Identity</div>
                          <div className="text-xs text-slate-400">Logo systems, banners & 3D art</div>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                        Vector
                      </span>
                    </div>
                  </div>

                  {/* Interactive Terminal Bar */}
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                      <span>Ready for new client briefs</span>
                    </div>
                    <Link
                      to="/contact"
                      className="text-cyan-400 hover:text-cyan-300 font-medium inline-flex items-center gap-1 group"
                    >
                      Book consultation
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

                {/* Floating Micro Badge 1 (Top Right) */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-6 -right-4 sm:-right-8 px-4 py-2.5 rounded-xl bg-[#060b18]/90 border border-indigo-500/30 backdrop-blur-xl shadow-[0_10px_30px_rgba(99,102,241,0.25)] flex items-center gap-3 hidden sm:flex"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">High Performance</div>
                    <div className="text-[10px] text-slate-400">Sub-second load times</div>
                  </div>
                </motion.div>

                {/* Floating Micro Badge 2 (Bottom Left) */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-6 -left-4 sm:-left-8 px-4 py-2.5 rounded-xl bg-[#060b18]/90 border border-cyan-500/30 backdrop-blur-xl shadow-[0_10px_30px_rgba(56,189,248,0.25)] flex items-center gap-3 hidden sm:flex"
                >
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Star className="w-4 h-4 fill-cyan-400 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">Pixel Precision</div>
                    <div className="text-[10px] text-slate-400">Award-grade UX craft</div>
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
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#060b18]/40 border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-4">
                Who We Are
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
                We Turn Ideas Into{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300">
                  Powerful Digital Solutions
                </span>
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-light">
                {companyInfo.description}
              </p>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8">
From responsive websites and scalable applications to creative brand visuals, we combine creativity with technical expertise to deliver customized digital experiences that help businesses grow and stand out.              </p>

              {/* Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">Modern Engineering</div>
                    <div className="text-xs text-slate-400">TypeScript, React & scalable APIs</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-white">User-Centered Design</div>
                    <div className="text-xs text-slate-400">Intuitive layouts designed to convert</div>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-cyan-400 group"
              >
                <span>Read our full agency story</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Right Visual Stats Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl p-8 sm:p-10 border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent backdrop-blur-xl">
                <div className="grid grid-cols-2 gap-6">
                  {/* Card 1 */}
                  <div className="p-6 rounded-2xl bg-[#060b18]/80 border border-white/[0.06] hover:border-indigo-500/40 hover:shadow-[0_0_25px_rgba(99,102,241,0.2)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-white mb-1">50+</div>
                    <div className="text-xs sm:text-sm text-slate-400">Digital Solutions Shipped</div>
                  </div>

                  {/* Card 2 */}
                  <div className="p-6 rounded-2xl bg-[#060b18]/80 border border-white/[0.06] hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(56,189,248,0.2)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-white mb-1">30+</div>
                    <div className="text-xs sm:text-sm text-slate-400">Satisfied Clients</div>
                  </div>

                  {/* Card 3 */}
                  <div className="p-6 rounded-2xl bg-[#060b18]/80 border border-white/[0.06] hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(139,92,246,0.2)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                      <Rocket className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-white mb-1">99.8%</div>
                    <div className="text-xs sm:text-sm text-slate-400">On-Time Milestones</div>
                  </div>

                  {/* Card 4 */}
                  <div className="p-6 rounded-2xl bg-[#060b18]/80 border border-white/[0.06] hover:border-indigo-500/40 hover:shadow-[0_0_25px_rgba(99,102,241,0.2)] transition-all group">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4 group-hover:scale-110 transition-transform">
                      <Star className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-white mb-1">5.0</div>
                    <div className="text-xs sm:text-sm text-slate-400">Average Review Score</div>
                  </div>
                </div>

                {/* Bottom Trust Tag */}
                <div className="mt-6 pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs text-slate-400">
                  <span>Registered & Dedicated Studio</span>
                  <span className="text-indigo-400 font-medium">Global Standards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. SERVICES PREVIEW SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="What We Do"
            title="Innovative Digital Solutions Built Around Your **Business**"
            subtitle="We deliver customized digital solutions focused on website development, web and mobile application development, and creative graphic design."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Website Development */}
            <div className="group relative rounded-2xl border border-white/[0.08] bg-[#060b18]/70 p-8 backdrop-blur-xl hover:border-indigo-500/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                  <Globe className="w-7 h-7" />
                </div>

                <div className="text-xs font-semibold text-indigo-400 tracking-wider uppercase mb-2">
                  Web Architecture
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                  Website Development
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                From professional business websites to advanced e-commerce platforms, we develop custom, responsive, and high-performance websites tailored to your business goals.                </p>
                {/* Subcategories list */}
                <div className="space-y-2 mb-8">
                  <Link
                    to="/services/website-development/normal"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:bg-indigo-500/10 hover:border-indigo-500/30 text-xs text-slate-300 transition-all"
                  >
                    <span>1. Normal Business Websites</span>
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                  </Link>

                  <Link
                    to="/services/website-development/ecommerce"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:bg-indigo-500/10 hover:border-indigo-500/30 text-xs text-slate-300 transition-all"
                  >
                    <span>2. E-commerce Online Stores</span>
                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400" />
                  </Link>
                </div>
              </div>

              <Link
                to="/services/website-development/normal"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white transition-colors group-hover:translate-x-1"
              >
                <span>Discover Web Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 2: Application Development */}
            <div className="group relative rounded-2xl border border-white/[0.08] bg-[#060b18]/70 p-8 backdrop-blur-xl hover:border-cyan-500/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(56,189,248,0.2)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
                  <Smartphone className="w-7 h-7" />
                </div>

                <div className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
                  Mobile & Cloud
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  Application Development
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                We develop powerful, scalable applications for Android, iOS, and web platforms, combining modern technologies, seamless functionality, and secure architecture to meet your business needs.                </p>
                {/* Subcategories list */}
                <div className="space-y-2 mb-8">
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-xs text-slate-300 flex items-center justify-between">
                    <span>Android & iOS Native Apps</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>

                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] text-xs text-slate-300 flex items-center justify-between">
                    <span>Custom SaaS & Web Dashboards</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>
                </div>
              </div>

              <Link
                to="/services/application-development"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white transition-colors group-hover:translate-x-1"
              >
                <span>Discover App Engineering</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Card 3: Graphic Design */}
            <div className="group relative rounded-2xl border border-white/[0.08] bg-[#060b18]/70 p-8 backdrop-blur-xl hover:border-purple-500/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(139,92,246,0.2)] transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
                  <Palette className="w-7 h-7" />
                </div>

                <div className="text-xs font-semibold text-purple-400 tracking-wider uppercase mb-2">
                  Visual Identity
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  Graphic Design
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                Creative brand identities, professional logo designs, promotional banners, and engaging visual assets designed to strengthen your brand identity and make a lasting impression.                </p>
                {/* Subcategories list */}
                <div className="space-y-2 mb-8">
                  <Link
                    to="/services/graphic-design/logo"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/30 text-xs text-slate-300 transition-all"
                  >
                    <span>1. Custom Logo Design</span>
                    <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
                  </Link>

                  <Link
                    to="/services/graphic-design/banner"
                    className="flex items-center justify-between p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/30 text-xs text-slate-300 transition-all"
                  >
                    <span>2. Promotional Banner Design</span>
                    <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
                  </Link>
                </div>
              </div>

              <Link
                to="/services/graphic-design/logo"
                className="inline-flex items-center gap-2 text-sm font-semibold text-purple-300 hover:text-white transition-colors group-hover:translate-x-1"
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
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#060b18]/60 border-t border-white/[0.06]">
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
                  className="p-7 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/35 hover:bg-white/[0.04] hover:shadow-[0_10px_30px_rgba(0,0,0,0.4),0_0_20px_rgba(99,102,241,0.15)] transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 border border-indigo-500/25 flex items-center justify-center text-indigo-300 mb-5 group-hover:scale-110 group-hover:text-cyan-300 transition-all">
                    {idx === 0 && <Users className="w-6 h-6" />}
                    {idx === 1 && <PenTool className="w-6 h-6" />}
                    {idx === 2 && <Clock className="w-6 h-6" />}
                    {idx === 3 && <Sparkles className="w-6 h-6" />}
                    {idx === 4 && <Shield className="w-6 h-6" />}
                    {idx === 5 && <Star className="w-6 h-6" />}
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-slate-400 text-sm leading-relaxed font-light">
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
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-400 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-4">
                Selected Work
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Explore Our Work & Creative Projects
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Projects' },
                { id: 'website', label: 'Websites' },
                { id: 'ecommerce', label: 'E-commerce' },
                { id: 'application', label: 'Applications' },
                { id: 'design', label: 'Branding' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                    activeCategory === tab.id
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-white/[0.04] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group rounded-2xl border border-white/[0.08] bg-[#060b18]/70 overflow-hidden hover:border-indigo-500/40 hover:shadow-[0_15px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Area with Gradient & Mockup Placeholder */}
                <div className="relative h-56 bg-gradient-to-br from-indigo-950/60 via-[#060b18] to-purple-950/50 p-6 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/10 text-white backdrop-blur-md border border-white/10">
                      {project.category}
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors"
                      aria-label={`View demo for ${project.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Abstract Visual Graphic for Project */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-75 group-hover:scale-105 transition-all duration-500 pointer-events-none">
                    <div className="w-36 h-36 rounded-full border border-indigo-500/30 bg-gradient-to-tr from-indigo-600/20 to-cyan-500/20 blur-sm flex items-center justify-center">
                      <Laptop className="w-12 h-12 text-slate-300" />
                    </div>
                  </div>

                  <div className="z-10">
                    <span className="text-[11px] text-slate-400 font-mono">
                      Placeholder Demo Link: {project.link}
                    </span>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5 line-clamp-2 font-light">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-white/[0.04] text-slate-300 border border-white/[0.05]"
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
                    className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 group-hover:underline"
                  >
                    <span>View Project Preview</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-white/[0.05] border border-white/10 hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all"
            >
              <span>Explore All Service Demos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. WORK PROCESS SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#060b18]/70 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="How We Work"
            title="Our 5-Step **Development Process**"
            subtitle="A streamlined, transparent, and collaborative approach that transforms your ideas into high-quality digital solutions, from initial planning to successful launch."
          />

          <div className="relative mt-16">
            {/* Desktop Center Connector Line */}
            <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-0.5 -translate-x-1/2 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 opacity-25" />

            <div className="space-y-12 lg:space-y-16">
              {processSteps.map((step, idx) => {
                const isEven = idx % 2 === 1;

                return (
                  <div
                    key={step.step}
                    className={`relative flex flex-col ${
                      isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'
                    } items-center gap-8 lg:gap-16`}
                  >
                    {/* Content Box */}
                    <div className="w-full lg:w-1/2">
                      <div
                        className={`p-8 rounded-2xl border border-white/[0.08] bg-[#060b18]/80 backdrop-blur-xl hover:border-indigo-500/35 hover:shadow-[0_10px_30px_rgba(0,0,0,0.4),0_0_20px_rgba(99,102,241,0.15)] transition-all ${
                          isEven ? 'lg:text-right' : 'lg:text-left'
                        }`}
                      >
                        <div
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-500/20 ${
                            isEven ? 'lg:ml-auto' : ''
                          }`}
                        >
                          <span>Step 0{step.step}</span>
                        </div>

                        <h4 className="text-2xl font-bold text-white mb-3">{step.title}</h4>

                        <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-light">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Step Icon / Circle Indicator */}
                    <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white font-bold text-xl shadow-[0_0_30px_rgba(99,102,241,0.35)] shrink-0 border border-indigo-400/30">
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
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-[#030712] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-gradient-to-r from-indigo-600/20 to-cyan-500/20 blur-[140px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto rounded-3xl border border-white/10 bg-[#060b18]/90 backdrop-blur-2xl p-10 sm:p-16 text-center shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
          <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-cyan-400 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6">
            Start Your Journey
          </span>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Let's Build Something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-cyan-300 font-extrabold">
              Amazing Together
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Have a project in mind, an idea to validate, or want to revamp your digital presence? We
            are ready to engineer your vision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto px-9 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_0_35px_rgba(99,102,241,0.4)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <span>Get In Touch With Us</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-slate-300 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:text-white transition-all flex items-center justify-center gap-2"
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
