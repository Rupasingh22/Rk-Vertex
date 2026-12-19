import React from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Palette,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  PenTool,
  ShoppingBag,
  Laptop,
  Image as ImageIcon,
} from "lucide-react";
import { mainServices } from "../data/services";
import PageHero from "../components/ui/PageHero";

const Services: React.FC = () => {
  return (
    <div className="relative overflow-hidden font-['Manrope']">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Our Capabilities"
        title="Comprehensive Digital **Services & Craft**"
        subtitle="Specialized expertise across modern website creation, enterprise-ready application development, and premium graphic design."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. INTERACTIVE SERVICE HIERARCHY OVERVIEW
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-8 px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 z-20">
        <div className="max-w-7xl mx-auto">
          <div className="p-6 sm:p-8 rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
            <div className="text-center mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-600">
                Service Architecture
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                Explore Our Specialized Sub-Categories
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Normal Website */}
              <Link
                to="/services/website-development/normal"
                className="group p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200/70 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-indigo-600 font-mono">
                    Web Dev
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-indigo-700">
                    Normal Websites
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-4 group-hover:text-indigo-600">
                  <span>View Demos</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>

              {/* E-Commerce Website */}
              <Link
                to="/services/website-development/ecommerce"
                className="group p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-purple-300 hover:bg-purple-50/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-purple-50 border border-purple-200/70 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-purple-600 font-mono">
                    Web Dev
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-purple-700">
                    E-Commerce Stores
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-4 group-hover:text-purple-600">
                  <span>View Demos</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>

              {/* Application Development */}
              <Link
                to="/services/application-development"
                className="group p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-cyan-300 hover:bg-cyan-50/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-cyan-50 border border-cyan-200/70 text-cyan-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-cyan-600 font-mono">
                    Mobile & SaaS
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-cyan-700">
                    App Development
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-4 group-hover:text-cyan-600">
                  <span>Mobile & Web</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>

              {/* Logo Design */}
              <Link
                to="/services/graphic-design/logo"
                className="group p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200/70 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <PenTool className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-indigo-600 font-mono">
                    Graphic Design
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-indigo-700">
                    Logo Systems
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-4 group-hover:text-indigo-600">
                  <span>View Gallery</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>

              {/* Banner Design */}
              <Link
                to="/services/graphic-design/banner"
                className="group p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-cyan-300 hover:bg-cyan-50/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-cyan-50 border border-cyan-200/70 text-cyan-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-cyan-600 font-mono">
                    Graphic Design
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5 group-hover:text-cyan-700">
                    Banner Creatives
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-4 group-hover:text-cyan-600">
                  <span>View Gallery</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. PRIMARY SERVICES DEEP DIVE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Service 1: Website Development */}
          <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:border-indigo-300 transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-4 border border-indigo-200/80">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Category 01</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                  Website Development
                </h3>

                <p className="text-slate-900 text-base leading-relaxed mb-6 font-light">
                  {mainServices[0].description}
                </p>

                {/* Subcategories Selector Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <Link
                    to="/services/website-development/normal"
                    className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/70 transition-all block group"
                  >
                    <div className="text-xs text-indigo-600 font-semibold uppercase mb-1">
                      Subcategory 1.1
                    </div>
                    <div className="text-base font-bold text-slate-900 group-hover:text-indigo-700 flex items-center justify-between">
                      <span>Normal Websites</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Corporate, portfolio, restaurant, clinic, & real estate
                      sites.
                    </p>
                  </Link>

                  <Link
                    to="/services/website-development/ecommerce"
                    className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-purple-300 hover:bg-purple-50/70 transition-all block group"
                  >
                    <div className="text-xs text-purple-600 font-semibold uppercase mb-1">
                      Subcategory 1.2
                    </div>
                    <div className="text-base font-bold text-slate-900 group-hover:text-purple-700 flex items-center justify-between">
                      <span>E-commerce Stores</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Complete online stores with carts, checkout, & inventory.
                    </p>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/services/website-development/normal"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-500/20"
                  >
                    Explore Normal Websites
                  </Link>
                  <Link
                    to="/services/website-development/ecommerce"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold text-sm transition-all shadow-md shadow-purple-500/20"
                  >
                    Explore E-commerce Stores
                  </Link>
                </div>
              </div>

              {/* Features List */}
              <div className="lg:col-span-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-6 sm:p-8">
                <h4 className="text-base font-bold text-slate-900 mb-4">
                  Included Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mainServices[0].features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Service 2: Application Development */}
          <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:border-cyan-300 transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-semibold mb-4 border border-cyan-200/80">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Category 02</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                  Application Development
                </h3>

                <p className="text-slate-900 text-base leading-relaxed mb-6 font-light">
                  {mainServices[1].description}
                </p>

                <div className="space-y-3 mb-8">
                  <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80">
                    <div className="text-sm font-bold text-slate-900 mb-1">
                      Cross-Platform Android & iOS Mobile Apps
                    </div>
                    <p className="text-xs text-slate-900 leading-relaxed">
                      High-performance mobile architectures deployed to Google
                      Play Store and Apple App Store with smooth animations and
                      offline data sync.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80">
                    <div className="text-sm font-bold text-slate-900 mb-1">
                      Web Applications & Custom SaaS Platforms
                    </div>
                    <p className="text-xs text-slate-900 leading-relaxed">
                      Dynamic web applications, business dashboards, user role
                      systems, and API integrations that automate company
                      workflows.
                    </p>
                  </div>
                </div>

                <Link
                  to="/services/application-development"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-sm transition-all shadow-md shadow-cyan-500/20"
                >
                  <span>Explore App Engineering & Mockups</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Features List */}
              <div className="lg:col-span-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-6 sm:p-8">
                <h4 className="text-base font-bold text-slate-900 mb-4">
                  Included Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mainServices[1].features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Service 3: Graphic Design */}
          <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-12 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:border-purple-300 transition-all">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold mb-4 border border-purple-200/80">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Category 03</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                  Graphic Design
                </h3>

                <p className="text-slate-900 text-base leading-relaxed mb-6 font-light">
                  {mainServices[2].description}
                </p>

                {/* Subcategories Selector Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <Link
                    to="/services/graphic-design/logo"
                    className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-purple-300 hover:bg-purple-50/70 transition-all block group"
                  >
                    <div className="text-xs text-purple-600 font-semibold uppercase mb-1">
                      Subcategory 3.1
                    </div>
                    <div className="text-base font-bold text-slate-900 group-hover:text-purple-700 flex items-center justify-between">
                      <span>Logo Design</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Custom logos, typography, vector branding & identity
                      books.
                    </p>
                  </Link>

                  <Link
                    to="/services/graphic-design/banner"
                    className="p-4 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/70 transition-all block group"
                  >
                    <div className="text-xs text-indigo-600 font-semibold uppercase mb-1">
                      Subcategory 3.2
                    </div>
                    <div className="text-base font-bold text-slate-900 group-hover:text-indigo-700 flex items-center justify-between">
                      <span>Banner Design</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Social media ads, marketing headers, billboard & web
                      banners.
                    </p>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/services/graphic-design/logo"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all shadow-md shadow-purple-500/20"
                  >
                    Explore Logo Gallery
                  </Link>
                  <Link
                    to="/services/graphic-design/banner"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-500/20"
                  >
                    Explore Banner Gallery
                  </Link>
                </div>
              </div>

              {/* Features List */}
              <div className="lg:col-span-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-6 sm:p-8">
                <h4 className="text-base font-bold text-slate-900 mb-4">
                  Included Specifications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mainServices[2].features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. CTA SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Tailored Quotations
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Need a Custom Mix of Services?
          </h3>
          <p className="text-slate-900 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light">
            Many of our clients combine website development, custom mobile
            applications, and complete branding for a unified product launch.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-600/30 transition-all hover:scale-105"
          >
            <span>Request a Custom Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
