import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Smartphone,
  Laptop,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Zap,
  Bell,
  Activity,
  CreditCard,
  UserCheck,
} from 'lucide-react';
import { appDevelopmentFeatures } from '../../data/services';
import PageHero from '../../components/ui/PageHero';
import SectionHeading from '../../components/ui/SectionHeading';

const AppDevelopment: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mobile' | 'web'>('mobile');

  const platforms = [
    {
      title: 'Cross-Platform Mobile Apps',
      badge: 'iOS & Android',
      desc: 'Unified codebases using React Native and Flutter that deliver native 60fps performance, camera/GPS access, push notifications, and offline data storage.',
      highlights: [
        'Single codebase for Apple App Store & Google Play',
        'Native device integrations (Biometrics, Bluetooth, GPS)',
        'Fluid gestures and custom 60fps animations',
        'Over-the-air hot updates and fast deployment',
      ],
    },
    {
      title: 'Full-Stack Web Applications',
      badge: 'SaaS & Enterprise',
      desc: 'Robust cloud-native software built with React, TypeScript, Next.js, and Node.js. Designed for high concurrency, complex data mutations, and multi-tenant security.',
      highlights: [
        'Role-based access control (RBAC) & OAuth 2.0',
        'Real-time WebSocket event feeds & messaging',
        'Interactive data analytics & CSV/PDF reporting',
        'Automated CI/CD pipelines & zero-downtime deploys',
      ],
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Software Engineering"
        title="Scalable **Application Development** For Web & Mobile"
        subtitle="We build high-performance mobile apps for iOS & Android and enterprise web platforms engineered for speed, security, and exponential growth."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. INTERACTIVE MOCKUP SHOWCASE SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2 block">
              Interactive Product Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Modern UI/UX Meets Enterprise Resilience
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Switch between our mobile architecture mockup and our cloud web application console
              to see how we structure digital user journeys.
            </p>

            {/* Platform Toggle */}
            <div className="inline-flex p-1.5 rounded-2xl bg-white/[0.04] border border-white/10 mt-6">
              <button
                onClick={() => setActiveTab('mobile')}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  activeTab === 'mobile'
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Mobile App Architecture</span>
              </button>
              <button
                onClick={() => setActiveTab('web')}
                className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                  activeTab === 'web'
                    ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Laptop className="w-4 h-4" />
                <span>SaaS Web Application</span>
              </button>
            </div>
          </div>

          {/* Simulated Interface Display */}
          <div className="relative max-w-4xl mx-auto">
            {activeTab === 'mobile' ? (
              /* Mobile Phone Mockup Frame */
              <div className="mx-auto max-w-sm rounded-[42px] border-4 border-slate-700 bg-midnight-950 p-4 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
                {/* Phone Speaker Notch */}
                <div className="w-32 h-4 bg-slate-800 rounded-full mx-auto mb-4" />

                {/* Simulated Screen */}
                <div className="rounded-[30px] bg-gradient-to-b from-slate-900 to-midnight-900 p-5 border border-white/[0.06] text-white">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center text-[10px] text-slate-400 mb-6 font-mono">
                    <span>09:41</span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      <span>5G</span>
                      <span>100%</span>
                    </div>
                  </div>

                  {/* App Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-xs text-slate-400">Welcome Back</div>
                      <div className="text-base font-bold text-white">Vertex Portal Pro</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                      <Bell className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Balance / Metric */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-600/30 to-purple-600/30 border border-cyan-500/30 mb-5">
                    <div className="text-[11px] text-cyan-300 font-medium">Monthly Processing</div>
                    <div className="text-2xl font-bold mt-1 tracking-tight">$84,250.00</div>
                    <div className="flex items-center gap-1 text-[11px] text-emerald-400 mt-2">
                      <Activity className="w-3.5 h-3.5" />
                      <span>+24.5% vs previous quarter</span>
                    </div>
                  </div>

                  {/* Quick Action Matrix */}
                  <div className="grid grid-cols-3 gap-2.5 mb-5">
                    <div className="p-3 rounded-xl bg-white/[0.03] text-center border border-white/[0.04]">
                      <Zap className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                      <div className="text-[10px] text-slate-300">Fast Deploy</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] text-center border border-white/[0.04]">
                      <CreditCard className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                      <div className="text-[10px] text-slate-300">Payouts</div>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] text-center border border-white/[0.04]">
                      <UserCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                      <div className="text-[10px] text-slate-300">Users</div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Live Feed
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between">
                      <span className="text-slate-200">Database synchronization</span>
                      <span className="text-emerald-400 font-mono text-[10px]">SUCCESS</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between">
                      <span className="text-slate-200">New user verified (iOS)</span>
                      <span className="text-cyan-400 font-mono text-[10px]">VERIFIED</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Home Indicator */}
                <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-4" />
              </div>
            ) : (
              /* Web Application Console Mockup */
              <div className="rounded-2xl border border-white/10 bg-midnight-950 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
                {/* Browser Controls */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="px-4 py-1 rounded-lg bg-white/[0.04] text-xs text-slate-400 font-mono">
                    https://app.rk-vertex.com/dashboard/analytics
                  </div>
                  <div className="text-xs text-cyan-400 font-semibold">Status: Online</div>
                </div>

                {/* Simulated Dashboard Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="text-xs text-slate-400">Total Active Users</div>
                    <div className="text-2xl font-bold text-white mt-1">128,420</div>
                    <div className="text-xs text-cyan-400 mt-1">↑ 18.2% this month</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="text-xs text-slate-400">API Response Time</div>
                    <div className="text-2xl font-bold text-white mt-1">42ms</div>
                    <div className="text-xs text-emerald-400 mt-1">Global 99.99% Uptime</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="text-xs text-slate-400">Active Microservices</div>
                    <div className="text-2xl font-bold text-white mt-1">16 / 16</div>
                    <div className="text-xs text-purple-400 mt-1">Zero latency spikes</div>
                  </div>
                </div>

                {/* Code / Architecture Snippet */}
                <div className="p-4 rounded-xl bg-black/60 border border-white/[0.06] font-mono text-xs text-slate-300">
                  <div className="text-slate-500">// Enterprise Cloud Integration Matrix</div>
                  <div>const application = await RKVertex.deploy(&#123;</div>
                  <div className="pl-4 text-cyan-300">framework: "React + TypeScript",</div>
                  <div className="pl-4 text-purple-300">target: ["Android", "iOS", "CloudWeb"],</div>
                  <div className="pl-4 text-emerald-300">database: "PostgreSQL with Realtime Subscriptions",</div>
                  <div className="pl-4 text-amber-300">auth: "Multi-factor OAuth2 with Encrypted JWT"</div>
                  <div>&#125;);</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. APP DEVELOPMENT PLATFORMS (MOBILE VS WEB)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-midnight-950/60">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Tailored Engineering"
            title="Platforms We Build **For Scale**"
            subtitle="From native mobile experiences to high-concurrency cloud software, we architect end-to-end digital tools."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {platforms.map((p) => (
              <div
                key={p.title}
                className="p-8 sm:p-10 rounded-3xl bg-midnight-900/70 border border-white/[0.08] hover:border-cyan-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 mb-4 inline-block">
                    {p.badge}
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">{p.title}</h3>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-light">
                    {p.desc}
                  </p>

                  <div className="space-y-3 mb-8">
                    {p.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/contact?service=Application+Development"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  <span>Inquire about this platform</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. ARCHITECTURAL FEATURES FROM DATA FILE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Engineering Standards"
            title="Built-In **Architecture Standards**"
            subtitle="We implement bank-grade security protocols, robust state management, and real-time observability."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appDevelopmentFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-7 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-cyan-500/30 hover:bg-white/[0.04] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-white/[0.08] flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                  <Cpu className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {feat.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          NEW: APPLICATION DEMO SHOWCASE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-midnight-950/60 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2 block">
                Project Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Explore Our Application Projects
              </h2>
              <p className="text-slate-400 text-sm mt-2 max-w-xl">
                Discover our application designs and digital solutions through our project showcase.
              </p>
            </div>
            <Link
              to="/contact?service=Application+Development"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all shadow-lg shadow-cyan-600/25 shrink-0"
            >
              <span>Start Your App Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* ── Editable application demos — add your images and links here ── */}
          {(() => {
            const applicationDemos = [
              {
                id: 'app-demo-1',
                title: 'Application Demo 1',
                description: 'Modern application interface and functionality showcase. Add your app description here.',
                category: 'Mobile Application',
                image: '/images/demos/app-demo-1.png',
                link: 'ADD_APPLICATION_DEMO_URL_1',
                tags: ['iOS', 'Android', 'React Native'],
              },
              {
                id: 'app-demo-2',
                title: 'Application Demo 2',
                description: 'Professional business application demo. Add your app description here.',
                category: 'Web Application',
                image: '/images/demos/app-demo-2.png',
                link: 'ADD_APPLICATION_DEMO_URL_2',
                tags: ['SaaS', 'Dashboard', 'TypeScript'],
              },
              {
                id: 'app-demo-3',
                title: 'Application Demo 3',
                description: 'Custom digital application solution. Add your app description here.',
                category: 'Mobile Application',
                image: '/images/demos/app-demo-3.png',
                link: 'ADD_APPLICATION_DEMO_URL_3',
                tags: ['Cross-Platform', 'Flutter'],
              },
              {
                id: 'app-demo-4',
                title: 'Application Demo 4',
                description: 'Enterprise-grade application with advanced features. Add your app description here.',
                category: 'Web Application',
                image: '/images/demos/app-demo-4.png',
                link: 'ADD_APPLICATION_DEMO_URL_4',
                tags: ['E-Commerce', 'Next.js', 'API'],
              },
            ];

            const isValidLink = (link: string) =>
              link.startsWith('http://') || link.startsWith('https://');

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {applicationDemos.map((demo, idx) => (
                  <div
                    key={demo.id}
                    className="group rounded-2xl border border-white/[0.08] bg-midnight-900/70 overflow-hidden hover:border-cyan-500/40 hover:shadow-[0_10px_35px_rgba(6,182,212,0.15)] transition-all duration-300 flex flex-col"
                  >
                    {/* Visual Preview Area */}
                    <div className="relative h-56 bg-gradient-to-br from-cyan-950/60 via-midnight-900 to-indigo-950/40 p-6 flex flex-col justify-between overflow-hidden">
                      {/* Badge & index */}
                      <div className="flex items-center justify-between z-10">
                        <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          {demo.category}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          0{idx + 1}
                        </span>
                      </div>

                      {/* App mockup visual — replace with actual screenshot when available */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-25 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500">
                        {demo.category === 'Mobile Application' ? (
                          <div className="w-24 h-40 rounded-[20px] border-2 border-cyan-500/40 bg-cyan-600/10 flex flex-col items-center justify-center gap-2">
                            <Smartphone className="w-10 h-10 text-cyan-300" />
                            <div className="w-8 h-1 rounded-full bg-cyan-400/40" />
                          </div>
                        ) : (
                          <div className="w-48 h-32 rounded-xl border-2 border-cyan-500/40 bg-cyan-600/10 flex items-center justify-center">
                            <Laptop className="w-14 h-14 text-cyan-300" />
                          </div>
                        )}
                      </div>

                      {/* Image path hint */}
                      <div className="z-10 text-[10px] text-slate-500 font-mono">
                        Image: {demo.image}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {demo.title}
                      </h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                        {demo.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {demo.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[11px] rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* View Demo button — only clickable if real URL is provided */}
                      {isValidLink(demo.link) ? (
                        <a
                          href={demo.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-cyan-600/20 text-cyan-300 hover:text-white border border-cyan-500/30 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                        >
                          <span>View Demo</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <div className="w-full py-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-slate-600 font-semibold text-xs flex items-center justify-center gap-2 cursor-default select-none">
                          <span>Demo Link Coming Soon</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          NEW: APPLICATION DEVELOPMENT PRICING
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Transparent Pricing"
            title="Application Development **Pricing**"
            subtitle="Pricing depends on features, complexity, platform, and project requirements. All values below are editable placeholders."
          />

          {/* Editable pricing data — update names, prices, and features here */}
          {(() => {
            const plans = [
              {
                id: 'app-basic',
                name: 'Basic Application',
                price: '₹8,000',
                period: '/ project',
                description: 'Perfect for validating an MVP or building a focused single-platform utility to test core business workflows.',
                features: [
                  'Single Platform (iOS, Android, or Web App)',
                  'Core User Flows & MVP Feature Scope',
                  'User Authentication & Secure Sessions',
                  'Modern Responsive UI Design',
                  'Standard Database & CRUD API Endpoints',
                  'Basic Push Notifications / Alerts',
                  'Error Logging & Crash Monitoring',
                ],
                isPopular: false,
                ctaText: 'Get Started',
                serviceParam: 'Application Development',
              },
              {
                id: 'app-professional',
                name: 'Professional Application',
                price: '₹8,000',
                period: '/ project',
                description: 'Production-grade cross-platform app built for active users, cloud sync, real-time features, and monetization.',
                features: [
                  'Cross-Platform Build (iOS & Android)',
                  'Custom REST / GraphQL Backend API',
                  'In-App Payments & Subscription Management',
                  'Real-Time Push Notifications & Messaging',
                  'Role-Based Access Control (RBAC)',
                  'Admin Web Dashboard for Data Management',
                  'App Store & Play Store Submission Assistance',
                  '3 Months Bug Fixes & Stability Warranty',
                ],
                isPopular: true,
                ctaText: 'Get Started',
                serviceParam: 'Application Development',
              },
              {
                id: 'app-custom',
                name: 'Custom Application',
                price: 'Custom Quote',
                period: '/ tailored scope',
                description: 'Fully custom-architected solutions for high concurrency, complex integrations, and enterprise-grade requirements.',
                features: [
                  'Full-Stack Cloud Architecture (AWS / GCP / Azure)',
                  'Real-Time WebSockets & Event-Driven Systems',
                  'Custom AI / ML Model Integrations',
                  'Microservices & Micro-Frontend Architecture',
                  'Bank-Grade Encryption & Compliance',
                  'Automated CI/CD Deployment Pipelines',
                  'Enterprise SLA & Load Testing',
                  'Dedicated Engineering Team & Ongoing Retainer',
                ],
                isPopular: false,
                ctaText: 'Request Custom Quote',
                serviceParam: 'Application Development',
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
                          ? 'bg-gradient-to-b from-cyan-950/60 to-midnight-900/80 border-cyan-500/50 shadow-[0_0_40px_rgba(6,182,212,0.18)]'
                          : 'bg-midnight-900/60 border-white/[0.08] hover:border-cyan-500/30 hover:shadow-[0_8px_30px_rgba(6,182,212,0.10)]'
                      }`}
                    >
                      {plan.isPopular && (
                        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                          <span className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-600/40">
                            Recommended
                          </span>
                        </div>
                      )}

                      {/* Plan Header */}
                      <div className="mb-6">
                        <h3 className={`text-lg font-bold mb-1 ${plan.isPopular ? 'text-cyan-300' : 'text-white'}`}>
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
                            <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? 'text-cyan-400' : 'text-cyan-500'}`} />
                            <span className="text-sm text-slate-300">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA Button */}
                      <Link
                        to={`/contact?service=${encodeURIComponent(plan.serviceParam)}`}
                        className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                          plan.isPopular
                            ? 'bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white shadow-lg shadow-cyan-600/30'
                            : 'bg-white/[0.04] hover:bg-cyan-600/20 text-cyan-300 hover:text-white border border-cyan-500/30'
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
                  * Application pricing depends on features, complexity, platform, timeline, and project requirements.
                  <Link to="/contact?service=Application+Development" className="text-cyan-400 hover:text-cyan-300 ml-1 underline underline-offset-2">
                    Contact us to discuss your project.
                  </Link>
                </p>
              </>
            );
          })()}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. CTA SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-midnight-950/80 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-950/40 via-midnight-900 to-indigo-950/30 p-10 sm:p-14 backdrop-blur-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2 block">
            Custom Software
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Have an Application Idea in Mind?
          </h3>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto mb-8 font-light">
            We will help you evaluate feasibility, draft technical requirements, create wireframe
            prototypes, and build a production-grade application.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?service=Application+Development"
              className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 shadow-lg shadow-cyan-600/30 transition-all flex items-center gap-2"
            >
              <span>Request Application Proposal</span>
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

export default AppDevelopment;
