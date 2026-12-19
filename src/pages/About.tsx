import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Rocket,
  Award,
  Eye,
  Heart,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Target,
  Compass,
  CheckCircle2,
  ShieldCheck,
  Users,
  MessageSquare,
  Clock,
} from "lucide-react";
import Logo from "../assets/Logo.png";
import { companyInfo, values } from "../data/company";
import SectionHeading from "../components/ui/SectionHeading";

const About: React.FC = () => {
  return (
    <div className="font-['Manrope'] relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. ABOUT HERO (PREMIUM TWO-COLUMN LAYOUT)
         ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-8 pb-12 md:pt-10 md:pb-14 lg:pt-12 lg:pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-400/12 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[550px] h-[550px] rounded-full bg-purple-400/10 blur-[150px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-400/10 blur-[160px] pointer-events-none" />

        {/* Floating Subtle Accent Dots */}
        <motion.div
          className="absolute top-28 right-[20%] w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)] pointer-events-none"
          animate={{
            y: [0, -14, 0],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-24 left-[15%] w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)] pointer-events-none"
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

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* ───────── Left Column: About Content ───────── */}
            <div className="lg:col-span-7 text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-indigo-50/90 text-indigo-700 border border-indigo-200/80 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                <span>About RK Vertex</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.12] mb-6"
              >
                Your Vision.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 font-extrabold">
                  Our Expertise.
                </span>{" "}
                Digital Excellence.
              </motion.h1>

              {/* Existing Subtitle & Mission Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-['Manrope'] space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed font-light"
              >
                <p>
                  RK Vertex helps businesses grow through custom website
                  development, powerful web and mobile applications, and
                  creative graphic design. We combine modern technology,
                  innovative thinking, and purposeful design to transform your
                  ideas into professional digital solutions that strengthen your
                  brand and accelerate business growth.{" "}
                </p>

                <p className="text-slate-900 text-sm sm:text-base border-l-2 border-indigo-500/70 pl-4 py-2 bg-indigo-50/60 rounded-r-xl">
                  Our mission is to turn your vision into powerful digital
                  products that create lasting value and drive measurable
                  growth.
                </p>
              </motion.div>
            </div>

            {/* ───────── Right Column: Company Logo Presentation ───────── */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-2 sm:-inset-4 rounded-3xl bg-gradient-to-tr from-indigo-300/25 via-purple-300/20 to-sky-300/25 blur-2xl opacity-75 animate-pulse-subtle pointer-events-none" />

              {/* Luxury Frame Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                className="relative w-full rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-[#fcfaf5] to-slate-50 p-6 sm:p-8 md:p-10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(15,23,42,0.08)] flex flex-col items-center justify-center text-center overflow-hidden group hover:border-indigo-300 transition-all duration-500"
              >
                {/* Subtle Top Gradient Shimmer Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400" />

                {/* Ambient Radial Spotlight inside Card */}
                <div className="absolute inset-0 bg-radial from-indigo-500/5 via-transparent to-transparent opacity-70 pointer-events-none" />

                {/* Company Logo Display */}
                <div className="relative z-10 w-full flex items-center justify-center py-4 sm:py-6">
                  <img
                    src={Logo}
                    alt={companyInfo.name}
                    className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] h-auto object-contain rounded-2xl shadow-[0_12px_30px_rgba(15,23,42,0.08)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Bottom Metadata Label */}
                <div className="relative z-10 mt-4 pt-4 border-t border-slate-200/80 w-full flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5 font-medium text-slate-700">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                    Official Brand Identity
                  </span>
                  <span className="font-mono text-[11px] text-indigo-600">
                    RK Vertex Studio
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#fcfcfd] to-transparent pointer-events-none" />
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. WHO WE ARE
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7">
              <span className="font-['Manrope'] inline-block px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 rounded-full bg-indigo-50 border border-indigo-200/80 mb-4 shadow-xs">
                Our Story
              </span>

              <h2 className=" font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
                A Creative Technology Studio Built To{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 font-extrabold">
                  Deliver Digital Excellence
                </span>
              </h2>

              <div className="font-['Manrope'] space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  At{" "}
                  <strong className="text-slate-900 font-semibold">
                    {companyInfo.name}
                  </strong>
                  , we are a forward-thinking digital solutions company
                  dedicated to helping startups, growing businesses, established
                  enterprises, and ambitious entrepreneurs build a strong
                  presence in the digital world.
                </p>

                <p className="font-['Manrope'] text-slate-900 text-sm sm:text-base leading-relaxed">
                  We believe that great digital products are created through the
                  perfect balance of innovative technology, thoughtful design,
                  and reliable development. Rather than relying on generic
                  templates, we focus on understanding your business goals,
                  identifying your requirements, and developing customized
                  digital solutions that deliver seamless experiences across
                  platforms.{" "}
                </p>
                <p className="text-slate-900 text-sm sm:text-base leading-relaxed">
                  Whether you are launching your first business website, looking
                  to engineer a scalable cross-platform mobile app, or need an
                  iconic brand identity with vector logos and marketing
                  collateral, our dedicated team is committed to delivering
                  exceptional craft.
                </p>
              </div>

              {/* Core Deliverables Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-200/80">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200/70 flex items-center justify-center text-indigo-600 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-800 font-medium">
                    Custom Website & E-Commerce Development
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-50 border border-cyan-200/70 flex items-center justify-center text-cyan-600 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-800 font-medium">
                    Web & Mobile Application Development
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 border border-purple-200/70 flex items-center justify-center text-purple-600 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-800 font-medium">
                    Creative Graphic & Logo Design
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200/70 flex items-center justify-center text-indigo-600 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-slate-800 font-medium">
                    Brand Identity & Marketing Designs
                  </span>
                </div>
              </div>
            </div>

            {/* Right Visual Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl p-8 border border-slate-200/90 bg-white/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
                <div className="space-y-6">
                  {/* Highlight Banner */}
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-cyan-50 border border-indigo-200/80">
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-5 h-5 text-cyan-600" />
                      <span className="text-sm font-semibold text-slate-900">
                        Our Motto
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 italic">
                      "{companyInfo.tagline}"
                    </p>
                  </div>

                  {/* Highlights list */}
                  <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <div className="text-xs text-indigo-600 font-mono uppercase mb-1">
                      Architecture
                    </div>
                    <div className="text-base font-bold text-slate-900 mb-1">
                      Tailored Custom Code
                    </div>
                    <p className="text-xs text-slate-900 leading-relaxed">
                      Every project is written with industry-leading frontend
                      performance, strict typing, and security in mind.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80">
                    <div className="text-xs text-cyan-600 font-mono uppercase mb-1">
                      Relationship
                    </div>
                    <div className="text-base font-bold text-slate-900 mb-1">
                      Long-Term Digital Partnership
                    </div>
                    <p className="text-xs text-slate-900 leading-relaxed">
                      We do not abandon you after delivery. We provide
                      maintenance, optimization, and iterative feature
                      expansion.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. MISSION & VISION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/85">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Direction & Purpose"
            title="Guided by Clear **Purpose**"
            subtitle="Our mission and vision define how we build relationships, make technological choices, and deliver client value."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm hover:border-indigo-300 hover:shadow-[0_15px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(99,102,241,0.12)] transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2 block">
                What Drives Us
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                Our Mission
              </h3>

              <p className="text-slate-900 text-base sm:text-lg leading-relaxed font-light">
                {companyInfo.mission}
              </p>

              <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center gap-3 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <span>Empowering enterprise & individual digital growth</span>
              </div>
            </div>

            {/* Vision Card */}
            <div className="relative rounded-3xl border border-slate-200/90 bg-white p-8 sm:p-10 shadow-sm hover:border-cyan-300 hover:shadow-[0_15px_40px_rgba(15,23,42,0.08),0_0_25px_rgba(6,182,212,0.12)] transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200/80 flex items-center justify-center text-cyan-600 mb-6 group-hover:scale-110 transition-transform">
                <Compass className="w-7 h-7" />
              </div>

              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-600 mb-2 block">
                Where We Are Heading
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                Our Vision
              </h3>

              <p className="text-slate-900 text-base sm:text-lg leading-relaxed font-light">
                {companyInfo.vision}
              </p>

              <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center gap-3 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span>Creative innovation with world-class quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. OUR VALUES
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Core Philosophy"
            title="The Values That **Define Our Work**"
            subtitle="Every interaction, line of code, and visual asset we generate is rooted in these non-negotiable principles."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => (
              <div
                key={val.title}
                className="p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-indigo-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.07),0_0_20px_rgba(99,102,241,0.1)] transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-50 via-purple-50 to-cyan-50 border border-indigo-200/80 flex items-center justify-center text-indigo-600 mb-5 group-hover:scale-110 group-hover:text-cyan-600 transition-all">
                  {idx === 0 && <Lightbulb className="w-6 h-6" />}
                  {idx === 1 && <Rocket className="w-6 h-6" />}
                  {idx === 2 && <Award className="w-6 h-6" />}
                  {idx === 3 && <Eye className="w-6 h-6" />}
                  {idx === 4 && <Heart className="w-6 h-6" />}
                  {idx === 5 && <TrendingUp className="w-6 h-6" />}
                </div>

                <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-700 transition-colors">
                  {val.title}
                </h4>

                <p className="text-slate-900 text-sm leading-relaxed font-light">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. WHY WORK WITH US
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-slate-50/85 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            badge="Client Commitment"
            title="Why Work With **RK Vertex**"
            subtitle="A transparent, reliable studio environment focused on client success and measurable ROI."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-cyan-300 hover:shadow-[0_10px_25px_rgba(6,182,212,0.12)] transition-all">
              <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600 mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h5 className="text-lg font-bold text-slate-900 mb-2">
                Collaborative Spirit
              </h5>
              <p className="text-xs text-slate-900 leading-relaxed font-light">
                We work as an extension of your own team. Your input shapes each
                design iteration and milestone review.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-indigo-300 hover:shadow-[0_10px_25px_rgba(99,102,241,0.12)] transition-all">
              <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h5 className="text-lg font-bold text-slate-900 mb-2">
                Strict Quality Control
              </h5>
              <p className="text-xs text-slate-900 leading-relaxed font-light">
                Extensive cross-browser, responsive screen, and performance
                audits ensure zero friction for end users.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-purple-300 hover:shadow-[0_10px_25px_rgba(139,92,246,0.12)] transition-all">
              <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 mb-4">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h5 className="text-lg font-bold text-slate-900 mb-2">
                Open Communication
              </h5>
              <p className="text-xs text-slate-900 leading-relaxed font-light">
                No jargon, no evasive updates. You receive regular progress
                demos and direct access to project leads.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-cyan-300 hover:shadow-[0_10px_25px_rgba(6,182,212,0.12)] transition-all">
              <div className="w-10 h-10 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-600 mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h5 className="text-lg font-bold text-slate-900 mb-2">
                Punctual Delivery
              </h5>
              <p className="text-xs text-slate-900 leading-relaxed font-light">
                We take deadlines seriously. Milestones are agreed upfront and
                adhered to with meticulous project management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. CTA SECTION
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto rounded-3xl border border-slate-200/90 bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/70 p-10 sm:p-14 text-center backdrop-blur-xl shadow-[0_20px_50px_rgba(15,23,42,0.07)]">
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Ready to Build Your Digital Legacy?
          </h3>
          <p className="text-slate-900 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light">
            Whether you need a full website build, custom mobile engineering, or
            a new brand identity, we are here to help you succeed.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_0_30px_rgba(99,102,241,0.35)] transition-all transform hover:-translate-y-0.5"
          >
            <span>Let's Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
