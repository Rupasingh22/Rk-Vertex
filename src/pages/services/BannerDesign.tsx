import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Image as ImageIcon,
  CheckCircle2,
  Maximize2,
  ArrowRight,
  Share2,
  Megaphone,
  Layout,
  MousePointerClick,
} from 'lucide-react';
import { bannerPortfolio } from '../../data/portfolio';
import PageHero from '../../components/ui/PageHero';
import SectionHeading from '../../components/ui/SectionHeading';
import Lightbox from '../../components/ui/Lightbox';

const BannerDesign: React.FC = () => {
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
    setCurrentImageIndex((prev) => (prev + 1) % bannerPortfolio.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + bannerPortfolio.length) % bannerPortfolio.length);
  };

  const bannerFormats = [
    {
      icon: <Share2 className="w-6 h-6 text-pink-400" />,
      title: 'Social Media Ad Creatives',
      desc: 'Optimized high-impact graphics for Instagram feed/stories, Facebook carousels, and LinkedIn sponsored posts.',
    },
    {
      icon: <Layout className="w-6 h-6 text-purple-400" />,
      title: 'Channel Headers & Covers',
      desc: 'Cohesive branding banners across YouTube headers, LinkedIn company pages, Twitter/X profiles, and Facebook cover photos.',
    },
    {
      icon: <MousePointerClick className="w-6 h-6 text-cyan-400" />,
      title: 'Google Display Network (GDN)',
      desc: 'Standard IAB banner sizes (Leaderboard, Medium Rectangle, Skyscraper, Mobile Banner) engineered for high click-through rates (CTR).',
    },
    {
      icon: <Megaphone className="w-6 h-6 text-amber-400" />,
      title: 'Promotional & Seasonal Sales',
      desc: 'Eye-catching discount banners, Black Friday creatives, product launch announcements, and event web graphics.',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Marketing Graphic Design"
        title="High-Converting **Digital Banners & Creatives**"
        subtitle="Stop the scroll. We design captivating digital banners and ad creatives that grab attention, tell your product story, and drive immediate user action."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. SERVICE INTRODUCTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-pink-400 mb-3 block">
                Visual Advertising Craft
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Banners Engineered To Captivate & Convert
              </h2>
              <div className="space-y-4 text-slate-300 text-base leading-relaxed font-light">
                <p>
                  In paid advertising and social media feeds, you have less than two seconds to
                  capture a viewer's attention before they scroll past. A poorly formatted banner
                  results in wasted ad spend and diminished brand credibility.
                </p>
                <p className="text-slate-400 text-sm">
                  We blend high-contrast typography, strategic focal points, branded color palettes,
                  and compelling calls-to-action. Each banner campaign is delivered across standard
                  ratios (1:1 square, 9:16 vertical story, 16:9 landscape, and IAB web banner
                  resolutions) with pixel-level crispness.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="text-sm text-slate-200">Ad Network Compliant Guidelines</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="text-sm text-slate-200">High-Resolution Retina Exports</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="text-sm text-slate-200">Consistent Brand Typography</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="text-sm text-slate-200">Organized PSD/Figma Deliverables</span>
                </div>
              </div>
            </div>

            {/* Right Banner Formats */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bannerFormats.map((f) => (
                <div
                  key={f.title}
                  className="p-5 rounded-2xl bg-midnight-900/80 border border-white/[0.06] hover:border-pink-500/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center mb-3">
                    {f.icon}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">{f.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. BANNER SHOWCASE GALLERY WITH LIGHTBOX (DATA-DRIVEN)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-midnight-950/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-pink-400 mb-2 block">
                Visual Advertising Showcase
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Banner Portfolio Showcase
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Click any banner to inspect in full-screen lightbox. Data is maintained in{' '}
                <code className="text-pink-300 font-mono text-xs">src/data/portfolio.ts</code>.
              </p>
            </div>

            <Link
              to="/contact?service=Banner+Design"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-pink-600/25 shrink-0"
            >
              <span>Order Custom Banners</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Banner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bannerPortfolio.map((item, idx) => (
              <div
                key={item.title}
                onClick={() => openLightbox(idx)}
                className="group relative rounded-2xl border border-white/[0.08] bg-midnight-900/80 overflow-hidden hover:border-pink-500/40 hover:shadow-[0_10px_35px_rgba(236,72,153,0.2)] transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Visual Area Placeholder */}
                <div className="relative h-56 bg-gradient-to-br from-pink-950/60 via-midnight-900 to-purple-950/40 p-6 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                      Creative 0{idx + 1}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(idx);
                      }}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                      aria-label="Maximize banner"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Graphical Mockup Center */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500">
                    <div className="w-40 h-28 rounded-xl border border-pink-500/30 bg-pink-600/10 flex items-center justify-center">
                      <ImageIcon className="w-12 h-12 text-pink-300" />
                    </div>
                  </div>

                  <div className="z-10 text-[10px] text-slate-400 font-mono">
                    File: {item.image}
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <h4 className="text-lg font-bold text-white group-hover:text-pink-300 transition-colors mb-2">
                    {item.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Multi-Format Ready</span>
                    <span className="text-pink-400 font-semibold group-hover:underline">
                      Preview Full Size →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Component */}
      <Lightbox
        images={bannerPortfolio}
        isOpen={lightboxOpen}
        currentIndex={currentImageIndex}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />

      {/* ─────────────────────────────────────────────────────────────
          NEW: BANNER DESIGN PRICING
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Transparent Pricing"
            title="Banner Design **Pricing**"
            subtitle="Professional ad creatives designed to capture attention and drive results. All pricing values are editable placeholders."
          />

          {/* Editable pricing data — update names, prices, and features here */}
          {(() => {
            const plans = [
              {
                id: 'banner-basic',
                name: 'Basic Banner Package',
                price: '₹500',
                period: '/ project',
                description: 'High-impact promotional graphics for a focused campaign or specific social announcement.',
                features: [
                  '2 Custom Banner Sizes (e.g. Hero + Social Ad)',
                  '2 Creative Visual Concept Variations',
                  'High-Resolution Web-Ready PNG & JPG',
                  'Up to 3 Revision Rounds',
                  'Stock Photography & Graphic Assets Included',
                  '48–72 Hour Standard Turnaround',
                ],
                isPopular: false,
                ctaText: 'Get Started',
                serviceParam: 'Banner Design',
              },
              {
                id: 'banner-professional',
                name: 'Professional Banner Package',
                price: '₹500',
                period: '/ project',
                description: 'Cohesive multi-channel ad set built for high click-through rates across all major digital advertising networks.',
                features: [
                  '5 Multi-Platform Sizes (Google, Meta, LinkedIn)',
                  'Custom Visual Concept & Headline Typography',
                  'Fully Editable Source Files (Figma / PSD)',
                  'A/B Testing Variation Included',
                  'Unlimited Design Revisions',
                  'Platform Ad Policy Compliance Guarantee',
                  '24–48 Hour Priority Turnaround',
                ],
                isPopular: true,
                ctaText: 'Get Started',
                serviceParam: 'Banner Design',
              },
              {
                id: 'banner-premium',
                name: 'Premium Banner Package',
                price: '₹500',
                period: '/ project',
                description: 'End-to-end advertising campaign collateral for major launches, seasonal promos, or complete brand rollouts.',
                features: [
                  '10+ Multi-Channel Sizes & Story Formats',
                  'Animated GIF / HTML5 Web Banner Variants',
                  'Remarketing & Retargeting Ad Creatives',
                  'All Editable Master Source Files',
                  'Dedicated Senior Creative Designer',
                  'Fast-Track Priority Turnaround',
                  'Commercial Rights & Asset Cloud Storage',
                ],
                isPopular: false,
                ctaText: 'Get Started',
                serviceParam: 'Banner Design',
              },
            ];

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${
                      plan.isPopular
                        ? 'bg-gradient-to-b from-pink-950/60 to-midnight-900/80 border-pink-500/50 shadow-[0_0_40px_rgba(236,72,153,0.18)]'
                        : 'bg-midnight-900/60 border-white/[0.08] hover:border-pink-500/30 hover:shadow-[0_8px_30px_rgba(236,72,153,0.10)]'
                    }`}
                  >
                    {plan.isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-pink-600/40">
                          Recommended
                        </span>
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="mb-6">
                      <h3 className={`text-lg font-bold mb-1 ${plan.isPopular ? 'text-pink-300' : 'text-white'}`}>
                        {plan.name}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{plan.description}</p>
                    </div>

                    {/* Price */}
                    <div className="mb-7 pb-7 border-b border-white/[0.08]">
                      <div className="flex items-end gap-2">
                        <span className="text-4xl font-extrabold text-white tracking-tight">{plan.price}</span>
                        {plan.period && (
                          <span className="text-sm text-slate-500 mb-1">{plan.period}</span>
                        )}
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? 'text-pink-400' : 'text-pink-500'}`} />
                          <span className="text-sm text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Link
                      to={`/contact?service=${encodeURIComponent(plan.serviceParam)}`}
                      className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                        plan.isPopular
                          ? 'bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white shadow-lg shadow-pink-600/30'
                          : 'bg-white/[0.04] hover:bg-pink-600/20 text-pink-300 hover:text-white border border-pink-500/30'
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
          4. CTA SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-midnight-950/80 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-white/10 bg-gradient-to-br from-pink-950/40 via-midnight-900 to-purple-950/30 p-10 sm:p-14 backdrop-blur-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-pink-400 mb-2 block">
            Ad Creatives
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Need High-Impact Marketing Creatives?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto mb-8 font-light">
            Whether for an upcoming product launch, promotional sale campaign, or complete social
            media overhaul, we design banners that convert.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?service=Banner+Design"
              className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 shadow-lg shadow-pink-600/30 transition-all flex items-center gap-2"
            >
              <span>Request Banner Creatives</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="px-8 py-4 rounded-xl font-semibold text-slate-300 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:text-white transition-all"
            >
              <span>Back to Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BannerDesign;
