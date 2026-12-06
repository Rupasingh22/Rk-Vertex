import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  ArrowRight,
  Globe,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ourWorkProjects, type WorkProject } from '../data/ourWork';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';

const isValidLiveUrl = (url: string): boolean =>
  url.startsWith('https://') || url.startsWith('http://');

const formatDisplayHost = (url: string): string => {
  if (!isValidLiveUrl(url)) return 'preview.rkvertex.com';
  try {
    return new URL(url).hostname;
  } catch {
    return 'preview.rkvertex.com';
  }
};

interface ProjectShowcaseRowProps {
  project: WorkProject;
  index: number;
}

const ProjectShowcaseRow: React.FC<ProjectShowcaseRowProps> = ({
  project,
  index,
}) => {
  const [imageError, setImageError] = useState(false);
  const isImageFirstOnDesktop = index % 2 === 0;
  const hasLiveUrl = isValidLiveUrl(project.liveUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="group relative rounded-3xl border border-slate-200/90 bg-white backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-[0_8px_30px_rgba(15,23,42,0.05)] hover:border-indigo-300 hover:shadow-[0_24px_60px_rgba(15,23,42,0.08),0_0_30px_rgba(99,102,241,0.1)] transition-all duration-500"
    >
      {/* Subtle top shimmer line */}
      <div className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-indigo-400/50 to-transparent opacity-60 group-hover:via-cyan-500/70 group-hover:opacity-100 transition-all duration-500" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Website Preview Image Column */}
        <div
          className={`lg:col-span-6 ${
            isImageFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-lg shadow-slate-900/8 group-hover:border-indigo-300 transition-colors duration-500">
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-slate-500 truncate max-w-[200px] sm:max-w-xs">
                {formatDisplayHost(project.liveUrl)}
              </div>
              <Globe className="w-3.5 h-3.5 text-slate-400" />
            </div>

            {/* Large Screenshot / Fallback Preview */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50">
              {!imageError ? (
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.title}`}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                /* Graceful agency-style preview fallback when screenshot file is not yet added */
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between bg-tech-grid">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="my-auto py-4 space-y-3">
                    <div className="w-20 h-2 rounded-full bg-indigo-400/60" />
                    <div className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                      {project.name}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 max-w-sm">
                      {project.title}
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 pt-2 max-w-md">
                      <div className="h-12 rounded-lg bg-white border border-slate-200" />
                      <div className="h-12 rounded-lg bg-indigo-50 border border-indigo-200" />
                      <div className="h-12 rounded-lg bg-white border border-slate-200" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>RK Vertex Craft</span>
                    <span>Responsive Web Experience</span>
                  </div>
                </div>
              )}

              {/* Subtle bottom gradient blend */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/15 to-transparent" />
            </div>
          </div>
        </div>

        {/* Project Details Column */}
        <div
          className={`lg:col-span-6 space-y-6 ${
            isImageFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {/* Number & Category */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono font-semibold text-cyan-600 tracking-wider">
              PROJECT 0{index + 1}
            </span>
            <span className="h-3 w-px bg-slate-300" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80">
              <Layers className="w-3.5 h-3.5" />
              <span>{project.category}</span>
            </span>
          </div>

          {/* Name & Title */}
          <div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight group-hover:text-indigo-700 transition-colors">
              {project.name}
            </h3>
            <p className="text-base sm:text-lg font-medium text-indigo-600 mt-1.5">
              {project.title}
            </p>
          </div>

          {/* Description */}
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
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
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/45 hover:scale-[1.02] transition-all duration-300"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="w-4 h-4" />
              </a>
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
      </div>
    </motion.article>
  );
};

const OurWork: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Selected Portfolio"
        title="Our **Work**"
        subtitle="Explore our completed website projects crafted for ambitious brands. Every build combines refined visual design, clean engineering, and measurable business performance."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. VERTICAL ALTERNATING PORTFOLIO PROJECTS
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
                key={project.id}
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
            Ready to Build Your Next{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600">
              Website?
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed font-light">
            Partner with RK Vertex to design and launch a high-performing website
            tailored to your brand, audience, and business goals.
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
