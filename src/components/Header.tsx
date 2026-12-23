import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Globe,
  Smartphone,
  Palette,
  ArrowLeft,
  ArrowRight,
  PenTool,
  Image,
} from "lucide-react";
import Logo from "../assets/Logo.png";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface SubItem {
  label: string;
  to: string;
}

interface ServiceCategory {
  icon: React.ReactNode;
  title: string;
  to: string;
  description: string;
  subItems?: SubItem[];
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const serviceCategories: ServiceCategory[] = [
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Website Development",
    to: "/services",
    description: "Modern, responsive websites tailored to your brand.",
    subItems: [
      { label: "Normal Website", to: "/services/website-development/normal" },
      {
        label: "E-commerce Website",
        to: "/services/website-development/ecommerce",
      },
    ],
  },
  {
    icon: <Palette className="w-5 h-5" />,
    title: "Graphic Design",
    to: "/services",
    description: "Visual identities that make lasting impressions.",
    subItems: [
      { label: "Logo Design", to: "/services/graphic-design/logo" },
      { label: "Banner Design", to: "/services/graphic-design/banner" },
    ],
  },
  {
    icon: <Smartphone className="w-5 h-5" />,
    title: "Application Development",
    to: "/services/application-development",
    description: "Cross-platform apps that drive engagement.",
    subItems: [
      {
        label: "Cross-Platform Android & iOS Mobile Apps",
        to: "/services/application-development",
      },
      {
        label: "Web Applications & Custom SaaS Platforms",
        to: "/services/application-development",
      },
    ],
  },
];

interface NavLink {
  label: string;
  to: string;
  hasDropdown?: boolean;
}

const navLinks: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", hasDropdown: true },
  { label: "Our Work", to: "/our-work" },
  { label: "Contact", to: "/contact" },
];

/* ------------------------------------------------------------------ */
/*  Dropdown animation variants                                        */
/* ------------------------------------------------------------------ */

const dropdownVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 350, damping: 28 },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.97,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

const mobileMenuVariants: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const mobileLinkVariants: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.08 * i,
      type: "spring",
      stiffness: 260,
      damping: 22,
    },
  }),
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesExpanded, setServicesExpanded] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeDesktopCategory, setActiveDesktopCategory] = useState<
    string | null
  >(null);
  const [activeMobileCategory, setActiveMobileCategory] = useState<
    string | null
  >(null);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setServicesExpanded(false);
    setDropdownOpen(false);
    setActiveDesktopCategory(null);
    setActiveMobileCategory(null);
  }

  /* ---- scroll listener ---- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ---- clear pending dropdown timer on unmount ---- */
  useEffect(() => {
    return () => {
      if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    };
  }, []);

  /* ---- close desktop dropdown on outside click or Escape ---- */
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
        setActiveDesktopCategory(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setActiveDesktopCategory(null);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* ---- lock body scroll when mobile menu is open ---- */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* ---- helpers ---- */
  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  const openDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(true);
  };

  const closeDropdown = () => {
    dropdownTimeout.current = setTimeout(() => {
      setDropdownOpen(false);
      setActiveDesktopCategory(null);
    }, 180);
  };

  const toggleDropdown = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen((prev) => {
      if (prev) setActiveDesktopCategory(null);
      return !prev;
    });
  };

  const closeDesktopDropdownImmediate = () => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setDropdownOpen(false);
    setActiveDesktopCategory(null);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setServicesExpanded(false);
    setActiveMobileCategory(null);
  };

  const selectedDesktopCat = serviceCategories.find(
    (cat) => cat.title === activeDesktopCategory,
  );
  const selectedMobileCat = serviceCategories.find(
    (cat) => cat.title === activeMobileCategory,
  );

  /* ---- Sub-item icon helper ---- */
  const subItemIcon = (to: string): React.ReactNode => {
    if (to.includes("logo")) return <PenTool className="w-4 h-4" />;
    if (to.includes("banner")) return <Image className="w-4 h-4" />;
    return <ArrowRight className="w-4 h-4" />;
  };

  /* ================================================================ */
  /*  Render                                                           */
  /* ================================================================ */

  return (
    <>
      <header
      className={`glass-nav fixed top-0 left-0 w-full z-50 font-['Manrope'] transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-2xl shadow-lg shadow-slate-900/[0.06] border-b border-slate-200"
          : "bg-white/80 backdrop-blur-md border-b border-slate-200/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* ───────── Logo ───────── */}
          <Link to="/" className="flex-shrink-0 group">
            <img
              src={Logo}
              alt="RK Vertex"
              className="h-8 md:h-10 w-auto object-contain rounded-md transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* ───────── Desktop Nav ───────── */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                /* ---- Services with Two-Level Menu ---- */
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <div className="flex items-center">
                    <Link
                      to={link.to}
                      className={`pl-4 pr-1 py-2 rounded-l-lg text-sm font-medium transition-colors duration-200 ${
                        isActive(link.to)
                          ? "text-indigo-600 font-semibold"
                          : "text-slate-900 hover:text-indigo-600"
                      }`}
                    >
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      onClick={toggleDropdown}
                      aria-label="Toggle Services dropdown"
                      aria-expanded={dropdownOpen}
                      className={`pl-0.5 pr-3 py-2 rounded-r-lg transition-colors duration-200 ${
                        isActive(link.to)
                          ? "text-indigo-600"
                          : "text-slate-900 hover:text-indigo-600"
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[350px] max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 p-4"
                      >
                        {!selectedDesktopCat ? (
                          /* Level 1: Vertical List of Main Service Categories Only */
                          <div className="flex flex-col gap-2">
                            {serviceCategories.map((cat) => (
                              <button
                                key={cat.title}
                                type="button"
                                onClick={() =>
                                  setActiveDesktopCategory(cat.title)
                                }
                                className="w-full text-left flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:border-indigo-300 hover:bg-indigo-50/70 transition-all group"
                              >
                                <span className="flex items-center gap-3 min-w-0">
                                  <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 text-indigo-600 group-hover:from-indigo-100 group-hover:to-cyan-100 transition-colors border border-indigo-200/70">
                                    {cat.icon}
                                  </span>
                                  <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
                                    {cat.title}
                                  </span>
                                </span>
                                <ChevronRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                              </button>
                            ))}
                          </div>
                        ) : (
                          /* Level 2: Vertical List of Selected Category Subcategories */
                          <div className="space-y-3">
                            <div className="pb-3 border-b border-slate-200/80 space-y-2.5">
                              <button
                                type="button"
                                onClick={() => setActiveDesktopCategory(null)}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                              >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span>Back to Categories</span>
                              </button>

                              <Link
                                to={selectedDesktopCat.to}
                                onClick={closeDesktopDropdownImmediate}
                                className="flex items-center gap-2.5 group"
                              >
                                <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 text-indigo-600 border border-indigo-200/70">
                                  {selectedDesktopCat.icon}
                                </span>
                                <span className="text-sm font-semibold text-slate-900 group-hover:text-indigo-700 transition-colors">
                                  {selectedDesktopCat.title}
                                </span>
                              </Link>
                            </div>

                            {selectedDesktopCat.subItems && (
                              <ul className="flex flex-col gap-2">
                                {selectedDesktopCat.subItems.map((sub) => (
                                  <li key={sub.label}>
                                    <Link
                                      to={sub.to}
                                      onClick={closeDesktopDropdownImmediate}
                                      className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 hover:border-indigo-300 hover:bg-indigo-50/70 text-xs font-medium text-slate-700 hover:text-indigo-700 transition-all group"
                                    >
                                      <span className="flex items-center gap-2.5">
                                        <span className="text-indigo-600 shrink-0">
                                          {subItemIcon(sub.to)}
                                        </span>
                                        <span>{sub.label}</span>
                                      </span>
                                      <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}

                        {/* bottom bar */}
                        <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex items-center justify-between gap-2">
                          <p className="text-xs text-slate-500">
                            Explore all our digital services
                          </p>
                          <Link
                            to="/services"
                            onClick={closeDesktopDropdownImmediate}
                            className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors shrink-0"
                          >
                            View All Services
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /* ---- Regular link ---- */
                <Link
                  key={link.label}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive(link.to)
                      ? "text-indigo-600 font-semibold"
                      : "text-slate-900 hover:text-indigo-600"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* ───────── CTA + hamburger ───────── */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/45 hover:scale-105 transition-all duration-300"
            >
              Let&rsquo;s Work Together
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* hamburger */}
            <button
              onClick={() =>
                mobileOpen ? closeMobileMenu() : setMobileOpen(true)
              }
              className="lg:hidden p-2 rounded-lg text-slate-900 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════════ */}
      {/*  Mobile Menu                                                   */}
      {/* ═══════════════════════════════════════════════════════════════ */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 top-0 z-[60] font-['Manrope'] bg-white/98 backdrop-blur-2xl lg:hidden overflow-y-auto border-l border-slate-200"
          >
            {/* close button at the top */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200">
              <Link to="/" onClick={closeMobileMenu} className="flex-shrink-0">
                <img
                  src={Logo}
                  alt="RK Vertex"
                  className="h-8 w-auto rounded-md"
                />
              </Link>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-lg text-slate-900 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* links */}
            <nav className="flex flex-col gap-1 px-4 pt-6 pb-10">
              {navLinks.map((link, i) =>
                link.hasDropdown ? (
                  <motion.div
                    key={link.label}
                    custom={i}
                    variants={mobileLinkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {/* Services toggle */}
                    <button
                      onClick={() => {
                        setServicesExpanded((prev) => {
                          if (prev) setActiveMobileCategory(null);
                          return !prev;
                        });
                      }}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                        isActive(link.to)
                          ? "text-indigo-600 bg-indigo-50"
                          : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${
                          servicesExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: { duration: 0.3, ease: "easeOut" },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: { duration: 0.2, ease: "easeIn" },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 pr-2 py-2 space-y-2">
                            {!selectedMobileCat ? (
                              /* Level 1: Main Service Categories Only */
                              serviceCategories.map((cat) => (
                                <button
                                  key={cat.title}
                                  type="button"
                                  onClick={() =>
                                    setActiveMobileCategory(cat.title)
                                  }
                                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-900 hover:bg-indigo-50 transition-colors text-left"
                                >
                                  <span className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200/70">
                                      {cat.icon}
                                    </span>
                                    <span className="text-sm font-semibold">
                                      {cat.title}
                                    </span>
                                  </span>
                                  <ChevronRight className="w-4 h-4 text-slate-400" />
                                </button>
                              ))
                            ) : (
                              /* Level 2: Selected Category Subcategories */
                              <div className="space-y-2">
                                <button
                                  type="button"
                                  onClick={() => setActiveMobileCategory(null)}
                                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                                >
                                  <ArrowLeft className="w-3.5 h-3.5" />
                                  <span>Back to Categories</span>
                                </button>

                                <Link
                                  to={selectedMobileCat.to}
                                  onClick={() => setMobileOpen(false)}
                                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-900 hover:bg-indigo-50 transition-colors"
                                >
                                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-200/70">
                                    {selectedMobileCat.icon}
                                  </span>
                                  <span className="text-sm font-semibold">
                                    {selectedMobileCat.title}
                                  </span>
                                </Link>

                                {selectedMobileCat.subItems && (
                                  <ul className="ml-11 space-y-0.5">
                                    {selectedMobileCat.subItems.map((sub) => (
                                      <li key={sub.label}>
                                        <Link
                                          to={sub.to}
                                          onClick={() => setMobileOpen(false)}
                                          className="flex items-center gap-2 text-sm text-slate-900 hover:text-indigo-600 py-1.5 transition-colors"
                                        >
                                          {subItemIcon(sub.to)}
                                          {sub.label}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key={link.label}
                    custom={i}
                    variants={mobileLinkVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-lg font-medium transition-colors ${
                        isActive(link.to)
                          ? "text-indigo-600 bg-indigo-50"
                          : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ),
              )}

              {/* mobile CTA */}
              <motion.div
                custom={navLinks.length}
                variants={mobileLinkVariants}
                initial="hidden"
                animate="visible"
                className="mt-6"
              >
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3.5 rounded-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-200"
                >
                  Let&rsquo;s Work Together
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
