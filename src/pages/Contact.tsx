import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import {
  InstagramIcon,
  TwitterIcon,
  LinkedinIcon,
  GithubIcon,
} from "../components/ui/SocialIcons";
import { contactInfo } from "../data/company";
import PageHero from "../components/ui/PageHero";

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  details?: string;
}

const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    service: preselectedService || "Normal Website",
    budget: "$1,000 - $3,000",
    details: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.fullName.trim()) {
      errs.fullName = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      errs.email = "Please provide an email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please provide a valid email format.";
    }

    if (!formData.details.trim()) {
      errs.details = "Please briefly share your project goals or requirements.";
    } else if (formData.details.trim().length < 10) {
      errs.details =
        "Please provide at least 10 characters describing your project.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate frontend validation & staging for future backend API
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="relative overflow-hidden font-['Manrope']">
      {/* ─────────────────────────────────────────────────────────────
          1. CONTACT HERO
         ───────────────────────────────────────────────────────────── */}
      <PageHero
        badge="Initiate A Collaboration"
        title="Let's Bring Your **Ideas to Life**"
        subtitle="Contact us for custom website development, application engineering, or creative graphic design. We respond to all project inquiries within 24 hours."
      />

      {/* ─────────────────────────────────────────────────────────────
          2. MAIN CONTENT: FORM & CONTACT DETAILS
         ───────────────────────────────────────────────────────────── */}
      <section className="relative py-10 sm:py-14 px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-8 sm:p-12 backdrop-blur-2xl shadow-[0_20px_50px_rgba(15,23,42,0.07)] relative overflow-hidden">
                {/* Form Header */}
                <div className="mb-8">
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-2 block">
                    Project Consultation Form
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                    Tell Us About Your Project
                  </h3>
                  <p className="text-slate-900 text-sm mt-1 font-light">
                    Fill out the form below and our lead technologist will
                    prepare a detailed proposal.
                  </p>
                </div>

                {isSubmitted ? (
                  /* Success Feedback Alert */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 mb-2">
                      Inquiry Staged Successfully!
                    </h4>
                    <p className="text-slate-900 text-sm max-w-md mx-auto leading-relaxed mb-6 font-light">
                      Thank you,{" "}
                      <strong className="text-slate-900 font-semibold">
                        {formData.fullName}
                      </strong>
                      . Your project parameters for{" "}
                      <span className="text-emerald-700 font-semibold">
                        {formData.service}
                      </span>{" "}
                      have been validated.
                    </p>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 max-w-md mx-auto mb-6 text-left">
                      <span className="text-cyan-700 font-semibold block mb-1">
                        Developer Note (Backend Integration Ready):
                      </span>
                      This form has been validated on the client side. Once you
                      integrate your backend endpoint (Node.js/Express,
                      Formspree, Resend, or EmailJS), this form will instantly
                      transmit to your production inbox.
                    </div>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: "",
                          email: "",
                          phone: "",
                          service: "Normal Website",
                          budget: "$1,000 - $3,000",
                          details: "",
                        });
                      }}
                      className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all"
                    >
                      Submit Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  /* Active Form */
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                          Full Name <span className="text-indigo-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              fullName: e.target.value,
                            })
                          }
                          placeholder="e.g. Alex Henderson"
                          className={`w-full px-4 py-3.5 rounded-xl bg-slate-50/80 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all ${
                            errors.fullName
                              ? "border-red-500 focus:border-red-500"
                              : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:bg-white"
                          }`}
                        />
                        {errors.fullName && (
                          <div className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.fullName}</span>
                          </div>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                          Email Address{" "}
                          <span className="text-indigo-600">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="alex@company.com"
                          className={`w-full px-4 py-3.5 rounded-xl bg-slate-50/80 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all ${
                            errors.email
                              ? "border-red-500 focus:border-red-500"
                              : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:bg-white"
                          }`}
                        />
                        {errors.email && (
                          <div className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Phone & Service Selection Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                          Phone Number{" "}
                          <span className="text-slate-400 font-normal">
                            (Optional)
                          </span>
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                          Service Selection{" "}
                          <span className="text-indigo-600">*</span>
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              service: e.target.value,
                            })
                          }
                          className="w-full px-4 py-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:bg-white transition-all cursor-pointer"
                        >
                          <option value="Normal Website">Normal Website</option>
                          <option value="E-commerce Website">
                            E-commerce Website
                          </option>
                          <option value="Application Development">
                            Application Development
                          </option>
                          <option value="Logo Design">Logo Design</option>
                          <option value="Banner Design">Banner Design</option>
                          <option value="Other">Other Custom Service</option>
                        </select>
                      </div>
                    </div>

                    {/* Budget Selection */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                        Estimated Budget{" "}
                        <span className="text-slate-400 font-normal">
                          (Optional)
                        </span>
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-50/80 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:bg-white transition-all cursor-pointer"
                      >
                        <option value="Under $1,000">Under $1,000</option>
                        <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                        <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                        <option value="$5,000 - $10,000">
                          $5,000 - $10,000
                        </option>
                        <option value="$10,000+">$10,000+ (Enterprise)</option>
                      </select>
                    </div>

                    {/* Project Details */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                        Project Details & Requirements{" "}
                        <span className="text-indigo-600">*</span>
                      </label>
                      <textarea
                        rows={5}
                        value={formData.details}
                        onChange={(e) =>
                          setFormData({ ...formData, details: e.target.value })
                        }
                        placeholder="Tell us about your brand, expected timelines, key features, reference websites, or special requirements..."
                        className={`w-full px-4 py-3.5 rounded-xl bg-slate-50/80 border text-sm text-slate-900 placeholder-slate-400 focus:outline-none transition-all resize-y ${
                          errors.details
                            ? "border-red-500 focus:border-red-500"
                            : "border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 focus:bg-white"
                        }`}
                      />
                      {errors.details && (
                        <div className="text-xs text-red-600 mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.details}</span>
                        </div>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-cyan-500 shadow-[0_8px_25px_rgba(99,102,241,0.3)] transition-all duration-300 flex items-center justify-center gap-2 text-sm disabled:opacity-50 cursor-pointer hover:scale-[1.01]"
                    >
                      {isSubmitting ? (
                        <span>Validating & Staging...</span>
                      ) : (
                        <>
                          <span>Submit Project Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="text-center text-[11px] text-slate-500">
                      🔒 Your information is confidential and will never be
                      shared with third parties.
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column: Contact Details & Info Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Communication Cards */}
              <div className="p-6 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm backdrop-blur-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-600 mb-4 block">
                  Studio Contact Points
                </span>

                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-200/70 text-indigo-600 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono">
                        Email Us
                      </div>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-lg bg-cyan-50 border border-cyan-200/70 text-cyan-600 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono">
                        Call Us Directly
                      </div>
                      <a
                        href={`tel:${contactInfo.phone}`}
                        className="text-sm font-semibold text-slate-900 hover:text-cyan-600 transition-colors"
                      >
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200/70 text-emerald-600 flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono">
                        WhatsApp Chat
                      </div>
                      <span className="text-sm font-semibold text-slate-900">
                        {contactInfo.whatsapp}
                      </span>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-lg bg-purple-50 border border-purple-200/70 text-purple-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-mono">
                        Office Location
                      </div>
                      <span className="text-sm font-semibold text-slate-900">
                        {contactInfo.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div className="mt-6 pt-5 border-t border-slate-200/80 flex items-center gap-3 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>Business Hours: Mon - Fri (09:00 AM - 06:00 PM)</span>
                </div>
              </div>

              {/* Social Channels Card */}
              <div className="p-6 rounded-2xl bg-white/95 border border-slate-200/90 shadow-sm backdrop-blur-xl">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 mb-3 block">
                  Connect on Social Networks
                </span>
                <p className="text-xs text-slate-900 leading-relaxed mb-4 font-light">
                  Follow our behind-the-scenes UI design process, engineering
                  updates, and agency announcements.
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-cyan-300 hover:bg-cyan-50/50 text-slate-700 hover:text-slate-900 flex items-center gap-2.5 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4 text-cyan-600" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-purple-300 hover:bg-purple-50/50 text-slate-700 hover:text-slate-900 flex items-center gap-2.5 transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-purple-600" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-indigo-300 hover:bg-indigo-50/50 text-slate-700 hover:text-slate-900 flex items-center gap-2.5 transition-colors"
                  >
                    <TwitterIcon className="w-4 h-4 text-indigo-600" />
                    <span>Twitter / X</span>
                  </a>

                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 hover:border-purple-300 hover:bg-purple-50/50 text-slate-700 hover:text-slate-900 flex items-center gap-2.5 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4 text-purple-600" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Consultation Guarantee */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-50/80 via-white to-cyan-50/80 border border-indigo-200/80 text-xs text-slate-700 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-slate-900 font-semibold">
                  <Sparkles className="w-4 h-4 text-cyan-600" />
                  <span>The RK Vertex Assurance</span>
                </div>
                <p className="text-slate-900 leading-relaxed font-light">
                  Every consultation includes an initial scoping architecture
                  assessment with zero obligation to proceed. We respect your
                  confidentiality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
