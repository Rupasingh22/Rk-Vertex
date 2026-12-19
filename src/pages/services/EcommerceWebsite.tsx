import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  CreditCard,
  Truck,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Package,
  BarChart3,
} from "lucide-react";
import { ecommerceDemos } from "../../data/services";
import PageHero from "../../components/ui/PageHero";
import SectionHeading from "../../components/ui/SectionHeading";
import LiveWebsitePreview from "../../components/ui/LiveWebsitePreview";

const EcommerceWebsite: React.FC = () => {
  const storeFeatures = [
    {
      icon: <Package className="w-6 h-6 text-emerald-600" />,
      title: "Dynamic Product Catalog",
      desc: "Variants (size, color, material), stock status, category filters, and high-res image galleries with zoom capability.",
    },
    {
      icon: <ShoppingBag className="w-6 h-6 text-cyan-600" />,
      title: "Persistent Shopping Cart",
      desc: "Slide-out mini cart, cart preservation across sessions, promo code vouchers, and dynamic shipping calculations.",
    },
    {
      icon: <CreditCard className="w-6 h-6 text-purple-600" />,
      title: "One-Click Secure Checkout",
      desc: "Seamless integration with Stripe, PayPal, Apple Pay, Google Pay, and localized bank transfer systems.",
    },
    {
      icon: <Truck className="w-6 h-6 text-amber-600" />,
      title: "Order & Shipping Tracking",
      desc: "Automated email confirmations, tracking number notifications, and customer order history dashboards.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-600" />,
      title: "PCI-DSS Compliant Security",
      desc: "End-to-end payment encryption, SSL enforcement, and automated fraud detection filters.",
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-pink-600" />,
      title: "Sales & Inventory Analytics",
      desc: "Real-time sales revenue reports, low inventory alerts, customer acquisition metrics, and conversion funnels.",
    },
  ];

  const benefits = [
    {
      title: "24/7 Global Revenue",
      desc: "Your storefront is always open, processing transactions and collecting customer orders in any timezone.",
    },
    {
      title: "Frictionless Conversion",
      desc: "Optimized checkout funnels designed to reduce cart abandonment and increase average order value (AOV).",
    },
    {
      title: "Mobile-First Shopping",
      desc: "Over 75% of e-commerce happens on phones. Our stores are engineered for fluid one-thumb checkout.",
    },
    {
      title: "Scale Without Limits",
      desc: "Whether managing 10 SKUs or 100,000 products, our cloud-backed architectures ensure zero downtime.",
    },
  ];

  return (
    <div className="font-['Manrope'] relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="E-Commerce Architecture"
        title="High-Converting **Online Stores & Marketplaces**"
        subtitle="Turn casual browsers into loyal buyers. We engineer lightning-fast digital storefronts with frictionless checkout and intelligent inventory management."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. SERVICE INTRODUCTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-3 block">
                Storefront Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
                Engineered For Maximum Conversion & Retention
              </h2>
              <div className="space-y-4 text-slate-700 text-base leading-relaxed font-light">
                <p>
                  A successful e-commerce store requires much more than an
                  attractive product grid. It requires instant page load speeds,
                  clear pricing transparency, micro-animations that reassure
                  shoppers, and a checkout experience that requires zero
                  unnecessary taps.
                </p>
                <p className="text-slate-900 text-sm">
                  We build customized e-commerce solutions tailored to
                  direct-to-consumer (D2C) brands, multi-vendor marketplaces,
                  and B2B wholesale suppliers. Each store includes intuitive
                  back-office management, allowing you to update inventory,
                  create discount campaigns, and fulfill orders effortlessly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Stripe & PayPal Integration
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Customer Accounts & Wishlists
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Automated Tax & Shipping Rules
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-sm text-slate-800">
                    Coupon & Discount Engine
                  </span>
                </div>
              </div>
            </div>

            {/* Right Benefits Showcase */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b) => (
                <div
                  key={b.title}
                  className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-300 transition-all"
                >
                  <h4 className="text-sm font-bold text-slate-900 mb-2">
                    {b.title}
                  </h4>
                  <p className="text-xs text-slate-900 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. COMPREHENSIVE STORE SPECIFICATIONS
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/85">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Full-Stack Capabilities"
            title="Everything Your Store Needs to **Scale**"
            subtitle="Built-in features designed to streamline retail operations and delight your online buyers."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {storeFeatures.map((feat) => (
              <div
                key={feat.title}
                className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-[0_10px_25px_rgba(16,185,129,0.08)] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-200/80 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {feat.title}
                </h4>
                <p className="text-xs text-slate-900 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. DEMO SHOWCASE GRID (DATA-DRIVEN & EDITABLE)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2 block">
                Live Store Demos
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                E-Commerce Store Demos
              </h2>
              <p className="text-slate-900 text-sm mt-2 max-w-xl">
                Explore our sample storefront configurations. Editable URL
                placeholders are maintained in{" "}
                <code className="text-emerald-700 font-['Manrope'] text-xs">
                  src/data/services.ts
                </code>
                .
              </p>
            </div>

            <Link
              to="/contact?service=E-commerce+Website"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-semibold text-sm transition-all shadow-lg shadow-emerald-600/25 shrink-0"
            >
              <span>Request E-Commerce Store</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ecommerceDemos.map((demo, idx) => (
              <div
                key={demo.title}
                className="group rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden hover:border-emerald-300 hover:shadow-[0_12px_35px_rgba(16,185,129,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Preview Area */}
                <div className="relative h-52 bg-gradient-to-br from-emerald-50 via-slate-50 to-cyan-50 p-6 flex flex-col justify-between overflow-hidden border-b border-slate-200/70">
                  <div className="flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-white/95 text-emerald-700 border border-emerald-200 shadow-xs">
                      Store 0{idx + 1}
                    </span>
                    <a
                      href={demo.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-white/95 hover:bg-emerald-50 text-emerald-600 border border-slate-200 shadow-xs flex items-center justify-center transition-colors"
                      aria-label={`Open demo for ${demo.title}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Live Website Preview */}
                  <LiveWebsitePreview
                    key={demo.link}
                    url={demo.link}
                    title={demo.title}
                    fallbackImage={demo.image}
                    fallbackIcon={
                      <div className="w-32 h-32 rounded-2xl border border-emerald-200 bg-white/80 flex items-center justify-center">
                        <ShoppingBag className="w-12 h-12 text-emerald-600" />
                      </div>
                    }
                  />

                  <div className="z-10 text-[10px] text-slate-500 font-['Manrope']">
                    URL Placeholder: {demo.link}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors">
                    {demo.title}
                  </h3>

                  <p className="text-slate-900 text-sm leading-relaxed mb-6">
                    {demo.description}
                  </p>

                  <a
                    href={demo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-emerald-50/80 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Store Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          PRICING SECTION – E-COMMERCE WEBSITE PRICING
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Transparent Pricing"
            title="E-commerce Website **Pricing**"
            subtitle="Select the store package that fits your business scale. All pricing details are editable in the data array below."
          />

          {/* Editable pricing data — update names, prices, and features here */}
          {(() => {
            const plans = [
              {
                id: "ecommerce-starter",
                name: "Starter E-commerce Package",
                price: "₹5,000",
                period: "/ project",
                description:
                  "Essential online store for boutique brands and creators launching their first digital storefront.",
                features: [
                  "Up to 50 Products Catalog Setup",
                  "Secure Payment Gateway (Razorpay / UPI / Stripe)",
                  "Mobile-First Shopping Experience",
                  "Basic Inventory & Order Management",
                  "Customer Account Registration & Login",
                  "Automated Order Confirmation Emails",
                  "SSL Security & Encrypted Checkout",
                ],
                isPopular: false,
                ctaText: "Get Started",
                serviceParam: "E-commerce Website",
              },
              {
                id: "ecommerce-business",
                name: "Business E-commerce Package",
                price: "₹5,000",
                period: "/ project",
                description:
                  "Full-featured commerce engine for scaling businesses that need advanced marketing, retention, and inventory tools.",
                features: [
                  "Up to 500 Products with Variants & Attributes",
                  "Smart Product Filtering & Instant Search",
                  "Coupon, Discounts & Promotions Engine",
                  "Abandoned Cart Recovery Automation",
                  "Automated Shipping & Tracking Integration",
                  "Customer Reviews, Ratings & Wishlist",
                  "Sales Analytics & Performance Dashboard",
                  "3 Months Dedicated Store Maintenance",
                ],
                isPopular: true,
                ctaText: "Get Started",
                serviceParam: "E-commerce Website",
              },
              {
                id: "ecommerce-advanced",
                name: "Advanced E-commerce Package",
                price: "₹5,000",
                period: "/ project",
                description:
                  "Enterprise-grade commerce platform tailored for omnichannel retail, multi-currency, and high-volume operations.",
                features: [
                  "Unlimited Product Catalog Architecture",
                  "Multi-Currency & International Tax Localization",
                  "ERP, CRM & Warehouse System Integration",
                  "B2B Wholesale / Tiered Customer Pricing",
                  "High-Concurrency Scalable Infrastructure",
                  "AI-Powered Product Recommendations",
                  "24/7 Uptime SLA & Dedicated Account Lead",
                  "6 Months Full-Stack Technical Support",
                ],
                isPopular: false,
                ctaText: "Get Started",
                serviceParam: "E-commerce Website",
              },
            ];

            return (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${
                        plan.isPopular
                          ? "bg-gradient-to-b from-emerald-50/90 to-white border-emerald-300 shadow-[0_14px_40px_rgba(16,185,129,0.12)]"
                          : "bg-white border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-[0_10px_30px_rgba(16,185,129,0.1)]"
                      }`}
                    >
                      {plan.isPopular && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                          <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/30">
                            Recommended
                          </span>
                        </div>
                      )}

                      {/* Plan Header */}
                      <div className="mb-6">
                        <h3
                          className={`text-lg font-bold mb-1 ${plan.isPopular ? "text-emerald-700" : "text-slate-900"}`}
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
                          <li
                            key={feature}
                            className="flex items-start gap-2.5"
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? "text-emerald-600" : "text-emerald-500"}`}
                            />
                            <span className="text-sm text-slate-900">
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
                            ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-lg shadow-emerald-600/25"
                            : "bg-emerald-50/80 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600"
                        }`}
                      >
                        <span>{plan.ctaText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Pricing note */}
                <p className="text-center text-xs text-slate-500 mt-8">
                  * Final quotation may vary depending on project requirements,
                  product volume, and customization complexity.
                  <Link
                    to="/contact?service=E-commerce+Website"
                    className="text-emerald-600 hover:text-emerald-700 ml-1 underline underline-offset-2"
                  >
                    Contact us for a custom quote.
                  </Link>
                </p>
              </>
            );
          })()}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. CTA TO REQUEST AN E-COMMERCE STORE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-slate-200/90 bg-gradient-to-br from-emerald-50/70 via-white to-cyan-50/70 p-10 sm:p-14 backdrop-blur-xl shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2 block">
            Online Commerce
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Ready to Start Selling to the World?
          </h3>
          <p className="text-slate-900 text-sm sm:text-base max-w-lg mx-auto mb-8 font-light">
            We will design a frictionless storefront that turns first-time
            shoppers into repeat brand champions.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?service=E-commerce+Website"
              className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 shadow-lg shadow-emerald-600/25 transition-all flex items-center gap-2"
            >
              <span>Request E-Commerce Store</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="px-8 py-4 rounded-xl font-semibold text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 hover:border-emerald-300 hover:text-emerald-700 shadow-xs transition-all"
            >
              <span>Back to Services</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EcommerceWebsite;
