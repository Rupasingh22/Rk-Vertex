import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Zap,
  Shield,
  Search,
  Smartphone,
  Laptop,
  Building,
  Briefcase,
  UtensilsCrossed,
  Stethoscope,
  GraduationCap,
  Home as HomeIcon,
} from 'lucide-react';
import { normalWebsiteDemos } from '../../data/services';
import PageHero from '../../components/ui/PageHero';
import SectionHeading from '../../components/ui/SectionHeading';

const NormalWebsite: React.FC = () => {
  const websiteTypes = [
    {
      icon: <Building className="w-6 h-6 text-indigo-400" />,
      title: 'Corporate & Business',
      desc: 'Authoritative online presence for consultancies, law firms, enterprises, and startups looking to build investor and client trust.',
    },
    {
      icon: <Briefcase className="w-6 h-6 text-purple-400" />,
      title: 'Creative Portfolios',
      desc: 'Visually immersive personal and agency showcase platforms highlighting past work, awards, and credentials.',
    },
    {
      icon: <UtensilsCrossed className="w-6 h-6 text-pink-400" />,
      title: 'Restaurants & Hospitality',
      desc: 'Elegant digital dining experiences with interactive menus, reservation booking integrations, and location mapping.',
    },
    {
      icon: <Stethoscope className="w-6 h-6 text-cyan-400" />,
      title: 'Healthcare & Clinics',
      desc: 'HIPAA-compliant, accessible clinic portals with practitioner profiles, patient resources, and appointment inquiries.',
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-emerald-400" />,
      title: 'Education & Coaching',
      desc: 'Engaging educational platforms with syllabus listings, instructor bios, testimonials, and student inquiry funnels.',
    },
    {
      icon: <HomeIcon className="w-6 h-6 text-amber-400" />,
      title: 'Real Estate & Property',
      desc: 'High-res property showcase platforms featuring filterable listings, floor plan previews, and direct lead generation.',
    },
  ];

  const benefits = [
    {
      icon: <Search className="w-5 h-5 text-indigo-400" />,
      title: 'Search Engine Optimization',
      desc: 'Clean semantic HTML, OpenGraph tags, and sitemaps designed for top Google search engine rankings.',
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: 'Sub-Second Page Speeds',
      desc: 'Optimized bundle sizes, modern image formats (WebP/AVIF), and CDN caching for instantaneous loads.',
    },
    {
      icon: <Smartphone className="w-5 h-5 text-purple-400" />,
      title: 'Adaptive Mobile Design',
      desc: 'Pixel-perfect responsiveness across ultra-wide monitors, laptops, tablets, and smartphones.',
    },
    {
      icon: <Shield className="w-5 h-5 text-emerald-400" />,
      title: 'Enterprise Security & SSL',
      desc: 'Hardened HTTP headers, SSL encryption, and form validation to safeguard your site and client inquiries.',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Website Development"
        title="High-Performance **Normal & Corporate Websites**"
        subtitle="Crafted custom from the ground up. We build lightning-fast, conversion-focused websites that convey authority and elevate your business."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. SERVICE INTRODUCTION & WHAT WE OFFER
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-3 block">
                Overview & Offerings
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Your Digital Headquarters Built For Modern Standards
              </h2>
              <div className="space-y-4 text-slate-300 text-base leading-relaxed font-light">
                <p>
                  A normal or business website is the digital front door of your organization. It
                  determines whether potential clients perceive you as an established market leader
                  or an amateur operation within the first three seconds of landing on your page.
                </p>
                <p className="text-slate-400 text-sm">
                  At RK Vertex, we do not build generic template-based sites. Every website is
                  engineered with modular component architecture, elegant off-white typography,
                  smooth scroll reveal interactions, and strong conversion architecture to turn
                  passive visitors into paying clients.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-sm text-slate-200">Custom UI/UX & Wireframing</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-sm text-slate-200">Interactive Animations</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-sm text-slate-200">Contact Forms & Lead Capture</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0" />
                  <span className="text-sm text-slate-200">Analytics & Google Tag Setup</span>
                </div>
              </div>
            </div>

            {/* Right Benefits Column */}
            <div className="lg:col-span-5 space-y-4">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="p-5 rounded-2xl bg-midnight-900/70 border border-white/[0.06] hover:border-indigo-500/30 transition-all"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center">
                      {b.icon}
                    </div>
                    <h4 className="text-base font-bold text-white">{b.title}</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-12">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. TYPES OF WEBSITES WE CREATE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-midnight-950/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Diverse Industry Applications"
            title="Types of Websites We **Architect**"
            subtitle="Tailored to your specific domain, regulatory standards, and client behavioral expectations."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websiteTypes.map((type) => (
              <div
                key={type.title}
                className="p-7 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/[0.08] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {type.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {type.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. DEMO SHOWCASE GRID (DATA-DRIVEN & EDITABLE)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2 block">
                Live Portfolio Demos
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Normal Website Showcase Demos
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Explore our sample live demo structures. Editable URL placeholders are maintained in{' '}
                <code className="text-indigo-300 font-mono text-xs">src/data/services.ts</code>.
              </p>
            </div>

            <Link
              to="/contact?service=Normal+Website"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm transition-all shadow-lg shadow-indigo-600/25 shrink-0"
            >
              <span>Request Normal Website</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {normalWebsiteDemos.map((demo, idx) => (
              <div
                key={demo.title}
                className="group rounded-2xl border border-white/[0.08] bg-midnight-900/70 overflow-hidden hover:border-indigo-500/40 hover:shadow-[0_10px_35px_rgba(99,102,241,0.15)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Preview / Placeholder Area */}
                <div className="relative h-52 bg-gradient-to-br from-indigo-950/60 via-midnight-900 to-purple-950/40 p-6 flex flex-col justify-between overflow-hidden">
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Demo 0{idx + 1}
                    </span>
                    <a
                      href={demo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                      aria-label={`Open demo for ${demo.title}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Graphical Mockup Center */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500">
                    <div className="w-32 h-32 rounded-2xl border border-indigo-500/30 bg-indigo-600/10 flex items-center justify-center">
                      <Laptop className="w-12 h-12 text-indigo-300" />
                    </div>
                  </div>

                  <div className="z-10 text-[10px] text-slate-400 font-mono">
                    URL Placeholder: {demo.link}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                    {demo.title}
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {demo.description}
                  </p>

                  <a
                    href={demo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-indigo-600/20 text-indigo-300 hover:text-white border border-indigo-500/30 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Demo Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          PRICING SECTION – WEBSITE DEVELOPMENT PRICING
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-midnight-950/60 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Transparent Pricing"
            title="Website Development **Pricing**"
            subtitle="Choose the package that fits your goals. All prices are editable placeholders — update them in the pricing data array below."
          />

          {/* Editable pricing data — update names, prices, and features here */}
          {(() => {
            const plans = [
              {
                id: 'website-basic',
                name: 'Basic Website Package',
                price: '₹3,000',
                period: '/ project',
                description: 'Perfect for individuals, freelancers, and small businesses needing a clean, professional online presence.',
                features: [
                  '3 to 5 Custom Designed Pages',
                  '100% Mobile & Tablet Responsive',
                  'Fast Loading Speed Optimization',
                  'Contact Form & Lead Capture',
                  'Basic SEO Meta & Sitemap Setup',
                  'Social Media & WhatsApp Integration',
                  '1 Month Complimentary Support',
                ],
                isPopular: false,
                ctaText: 'Get Started',
                serviceParam: 'Normal Website',
              },
              {
                id: 'website-professional',
                name: 'Professional Website Package',
                price: '₹3,000',
                period: '/ project',
                description: 'Ideal for growing businesses and brands that need bespoke UI, strong conversions, and performance-tuned architecture.',
                features: [
                  '6 to 10 Bespoke Designed Pages',
                  'Custom UI/UX & Micro-Animations',
                  'CMS / Blog Integration',
                  'Advanced On-Page SEO Architecture',
                  'Google Analytics 4 & Meta Pixel Setup',
                  'High-Performance Tuning (90+ PageSpeed)',
                  'Multi-Step Lead Inquiry Funnel',
                  '3 Months Priority Support & Maintenance',
                ],
                isPopular: true,
                ctaText: 'Get Started',
                serviceParam: 'Normal Website',
              },
              {
                id: 'website-premium',
                name: 'Premium Website Package',
                price: '₹3,000',
                period: '/ project',
                description: 'Built for enterprises and ambitious brands requiring custom architecture, advanced integrations, and maximum impact.',
                features: [
                  'Unlimited / Custom Page Architecture',
                  '100% Bespoke Interactive Visual Design',
                  'Complex API & CRM Integrations',
                  'Multi-Language & Localization Support',
                  'Enterprise-Grade Security Protocols',
                  'Custom Admin / Dashboard Portal',
                  'Dedicated Technical Project Lead',
                  '6 Months Comprehensive Support & SLA',
                ],
                isPopular: false,
                ctaText: 'Get Started',
                serviceParam: 'Normal Website',
              },
            ];

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${
                      plan.isPopular
                        ? 'bg-gradient-to-b from-indigo-950/60 to-midnight-900/80 border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.2)]'
                        : 'bg-midnight-900/60 border-white/[0.08] hover:border-indigo-500/30 hover:shadow-[0_8px_30px_rgba(99,102,241,0.12)]'
                    }`}
                  >
                    {plan.isPopular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/40">
                          Recommended
                        </span>
                      </div>
                    )}

                    {/* Plan Header */}
                    <div className="mb-6">
                      <h3 className={`text-lg font-bold mb-1 ${plan.isPopular ? 'text-indigo-300' : 'text-white'}`}>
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
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? 'text-indigo-400' : 'text-indigo-500'}`} />
                          <span className="text-sm text-slate-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <Link
                      to={`/contact?service=${encodeURIComponent(plan.serviceParam)}`}
                      className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                        plan.isPopular
                          ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-lg shadow-indigo-600/30'
                          : 'bg-white/[0.04] hover:bg-indigo-600/20 text-indigo-300 hover:text-white border border-indigo-500/30'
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
          5. CTA TO REQUEST A WEBSITE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-midnight-950/80 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/40 via-midnight-900 to-purple-950/30 p-10 sm:p-14 backdrop-blur-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2 block">
            Start Your Project
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Launch Your New Business Website?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto mb-8 font-light">
            We will collaborate on your wireframes, refine your messaging, and launch a website you
            are proud to share with every client.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?service=Normal+Website"
              className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
            >
              <span>Request Normal Website</span>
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

export default NormalWebsite;
