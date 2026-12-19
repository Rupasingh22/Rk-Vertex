import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  PenTool,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  FileImage,
  Award,
  Type,
  Sliders,
} from "lucide-react";
import { logoPortfolio } from "../../data/portfolio";
import PageHero from "../../components/ui/PageHero";
import SectionHeading from "../../components/ui/SectionHeading";
import Lightbox from "../../components/ui/Lightbox";

const LogoDesign: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % logoPortfolio.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + logoPortfolio.length) % logoPortfolio.length,
    );
  };

  const logoProcess = [
    {
      step: "01",
      title: "Brand Brief & Discovery",
      desc: "We analyze your company philosophy, competitive landscape, and audience demographics to establish a clear design direction.",
    },
    {
      step: "02",
      title: "Concept Exploration",
      desc: "We develop multiple divergent visual concepts ranging from minimal wordmarks to symbolic emblems and modern geometric monograms.",
    },
    {
      step: "03",
      title: "Vector Craft & Typography",
      desc: "The chosen direction is refined with mathematical precision, kerning adjustments, and scalable vector bezier curves.",
    },
    {
      step: "04",
      title: "Full Identity Guidelines",
      desc: "We deliver comprehensive color palettes (HEX/RGB/CMYK), typography stacks, clear-space rules, and dark/light mode variants.",
    },
  ];

  return (
    <div className="font-['Manrope'] relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Brand Identity Design"
        title="Timeless & Iconic **Logo Design Systems**"
        subtitle="Your logo is the cornerstone of your brand equity. We create memorable, versatile logo marks crafted to command attention across digital and print mediums."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. SERVICE INTRODUCTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 mb-3 block">
                Visual Identity Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Crafting Logos That Stand The Test of Time
              </h2>
              <div className="space-y-4 text-slate-700 text-base leading-relaxed font-light">
                <p>
                  A great logo is simple, distinctive, memorable, and enduring.
                  In a world saturated with digital noise, an iconic logo
                  instantly communicates your quality and values to prospective
                  clients.
                </p>
                <p className="text-slate-900 text-sm">
                  We don't use automated logo makers or stock icons. Every
                  concept is originated through custom vector sketching, color
                  psychology theory, and precise typographic pairing. When we
                  hand off your logo, you receive comprehensive master vector
                  files (SVG, AI, EPS, PDF, high-res PNG) ready for billboards,
                  mobile app icons, or embroidered apparel.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    100% Vector Source Files
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Light & Dark Mode Formats
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Color Palette & Font Pairing
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Full Commercial Copyright
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual Features */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-3">
                  <Type className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">
                  Custom Typography
                </div>
                <div className="text-xs text-slate-900">
                  Hand-tuned lettering & kerning
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mx-auto mb-3">
                  <Sliders className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">
                  Color Systems
                </div>
                <div className="text-xs text-slate-900">
                  CMYK, RGB & digital HEX tokens
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center mx-auto mb-3">
                  <FileImage className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">
                  Infinite Scalability
                </div>
                <div className="text-xs text-slate-900">
                  Lossless vector mathematical paths
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs text-center">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">
                  Brand Guideline Book
                </div>
                <div className="text-xs text-slate-900">
                  Usage rules and placement guide
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. LOGO DESIGN PROCESS
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/85">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="The Design Lifecycle"
            title="Our 4-Stage **Logo Creation Process**"
            subtitle="Methodical, creative, and collaborative design phases that guarantee a remarkable visual identity."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {logoProcess.map((proc) => (
              <div
                key={proc.step}
                className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-purple-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl font-extrabold text-purple-500/40 font-['Manrope'] mb-4">
                    {proc.step}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">
                    {proc.title}
                  </h4>
                  <p className="text-xs text-slate-900 leading-relaxed">
                    {proc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. LOGO SHOWCASE GALLERY WITH LIGHTBOX (DATA-DRIVEN)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 mb-2 block">
                Brand Gallery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Logo Portfolio Showcase
              </h2>
              <p className="text-slate-900 text-sm mt-2 max-w-xl">
                Click any logo card to inspect in full-screen lightbox. Data is
                easily updated in{" "}
                <code className="text-purple-700 font-['Manrope'] text-xs">
                  src/data/portfolio.ts
                </code>
                .
              </p>
            </div>

            <Link
              to="/contact?service=Logo+Design"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-600/25 shrink-0"
            >
              <span>Order Custom Logo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {logoPortfolio.map((item, idx) => (
              <div
                key={item.title}
                onClick={() => openLightbox(idx)}
                className="group relative rounded-2xl border border-slate-200/90 bg-white shadow-sm p-8 hover:border-purple-300 hover:shadow-[0_12px_35px_rgba(139,92,246,0.12)] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center min-h-[260px] overflow-hidden"
              >
                {/* Background Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/70 via-transparent to-cyan-50/70 opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Vector Brand Placeholder Emblem */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-50 to-cyan-50 border border-purple-200/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <PenTool className="w-10 h-10 text-purple-600" />
                </div>

                <h4 className="text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors z-10">
                  {item.title}
                </h4>

                <div className="text-[11px] text-slate-500 font-['Manrope'] mt-1 z-10">
                  Path: {item.image}
                </div>

                {/* Hover Maximize Pill */}
                <div className="absolute bottom-4 inset-x-4 py-2 rounded-lg bg-slate-900/90 backdrop-blur-md text-xs text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 flex items-center justify-center gap-1.5 z-10">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to Preview Lightbox</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Component */}
      <Lightbox
        images={logoPortfolio}
        isOpen={lightboxOpen}
        currentIndex={currentImageIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />

      {/* ─────────────────────────────────────────────────────────────
          NEW: LOGO DESIGN PRICING
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Transparent Pricing"
            title="Logo Design **Pricing**"
            subtitle="Invest in a logo that represents your brand perfectly. All pricing values are editable placeholders you can update anytime."
          />

          {/* Editable pricing data — update names, prices, and features here */}
          {(() => {
            const plans = [
              {
                id: "logo-basic",
                name: "Basic Logo Package",
                price: "₹300",
                period: "/ project",
                description:
                  "Essential logo design for startups, freelancers, and entrepreneurs starting their brand identity journey.",
                features: [
                  "2 Unique Original Logo Concepts",
                  "Up to 3 Rounds of Revisions",
                  "High-Resolution PNG & JPG Formats",
                  "Transparent Background Files Included",
                  "Color Palette & Font Pairing Guide",
                  "Full Commercial Copyright Ownership",
                ],
                isPopular: false,
                ctaText: "Get Started",
                serviceParam: "Logo Design",
              },
              {
                id: "logo-professional",
                name: "Professional Logo Package",
                price: "₹300",
                period: "/ project",
                description:
                  "Complete visual identity package for businesses ready to build industry authority and long-lasting brand recall.",
                features: [
                  "4 Bespoke Creative Logo Concepts",
                  "Unlimited Revisions on Chosen Concept",
                  "Complete Vector Files (AI, EPS, SVG, PDF)",
                  "Print-Ready & High-Res Digital Deliverables",
                  "3D Realistic Brand Mockup Presentation",
                  "Favicon & Social Media Profile Variants",
                  "Brand Style Sheet (Colours & Typography)",
                  "Full Commercial Usage Rights",
                ],
                isPopular: true,
                ctaText: "Get Started",
                serviceParam: "Logo Design",
              },
              {
                id: "logo-premium",
                name: "Premium Branding Package",
                price: "₹300",
                period: "/ project",
                description:
                  "All-inclusive brand transformation delivering corporate guidelines, stationery, social kits, and lifetime assets.",
                features: [
                  "6 Premium Creative Logo Concepts",
                  "Comprehensive Brand Guidelines Book (20+ pages)",
                  "Stationery Suite (Business Card, Letterhead, Envelope)",
                  "Social Media Kit (Avatars, Covers, Post Templates)",
                  "Complete Vector Suite & All Source Files",
                  "Sub-Mark, Monochrome & Inverted Variations",
                  "Font Licensing Guidance & Asset Delivery",
                  "Lifetime Brand Asset Cloud Archive",
                ],
                isPopular: false,
                ctaText: "Get Started",
                serviceParam: "Logo Design",
              },
            ];

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${
                      plan.isPopular
                        ? "bg-gradient-to-b from-purple-50/90 to-white border-purple-300 shadow-[0_14px_40px_rgba(139,92,246,0.12)]"
                        : "bg-white border-slate-200/90 shadow-xs hover:border-purple-300 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)]"
                    }`}
                  >
                    {plan.isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30">
                          Recommended
                        </span>
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="mb-6">
                      <h3
                        className={`text-lg font-bold mb-1 ${plan.isPopular ? "text-purple-700" : "text-slate-900"}`}
                      >
                        {plan.name}
                      </h3>
                      <p className="text-xs text-slate-900 leading-relaxed">
                        {plan.description}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="mb-7 pb-7 border-b border-slate-200/80">
                      <div className="flex items-end gap-2">
                        <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                          {plan.price}
                        </span>
                        {plan.period && (
                          <span className="text-sm text-slate-500 mb-1">
                            {plan.period}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? "text-purple-600" : "text-purple-500"}`}
                          />
                          <span className="text-sm text-slate-700">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Link
                      to={`/contact?service=${encodeURIComponent(plan.serviceParam)}`}
                      className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                        plan.isPopular
                          ? "bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 text-white shadow-lg shadow-purple-600/25"
                          : "bg-purple-50/80 hover:bg-purple-600 text-purple-700 hover:text-white border border-purple-200 hover:border-purple-600"
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. CTA TO ORDER LOGO DESIGN
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-slate-200/90 bg-gradient-to-br from-purple-50/70 via-white to-indigo-50/70 p-10 sm:p-14 backdrop-blur-xl shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
          <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 mb-2 block">
            Brand Identity
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Ready to Give Your Brand an Iconic Face?
          </h3>
          <p className="text-slate-900 text-sm sm:text-base max-w-lg mx-auto mb-8 font-light">
            We will collaborate on your concepts, explore bespoke typography,
            and deliver a logo system that commands instant authority.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?service=Logo+Design"
              className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 shadow-lg shadow-purple-600/25 transition-all flex items-center gap-2"
            >
              <span>Request Logo Design</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="px-8 py-4 rounded-xl font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 hover:border-purple-300 hover:text-purple-700 shadow-xs transition-all"
            >
              <span>Back to Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LogoDesign;
