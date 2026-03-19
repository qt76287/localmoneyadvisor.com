/*
 * QuotePage — Dedicated trust quote request page
 * Design: Broadsheet editorial — warm, professional, trust-focused
 * This is the "conversion" page for leads who are ready to act.
 */
import { useState, useCallback } from "react";
import { Link } from "wouter";
import {
  Shield,
  Home,
  Users,
  Clock,
  ChevronRight,
  ArrowLeft,
  Check,
  Loader2,
  Phone,
  BadgePercent,
} from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/hero-quote-g2kf44aabTZatxGJVt6cEw.webp";
const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/LMAlogo_20b071a3.png";

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
}

function validateUKPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  const ukMobile = /^(?:0|\+44)7\d{9}$/;
  const ukLandline = /^(?:0|\+44)[123]\d{8,9}$/;
  return ukMobile.test(cleaned) || ukLandline.test(cleaned);
}

export default function QuotePage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    propertyType: "",
    estimatedValue: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = useCallback((field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "Required";
    if (!formData.lastName.trim()) newErrors.lastName = "Required";
    if (!validateEmail(formData.email)) newErrors.email = "Please enter a valid email";
    if (!validateUKPhone(formData.phone)) newErrors.phone = "Please enter a valid UK phone number";
    if (!formData.propertyType) newErrors.propertyType = "Please select a property type";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
  };

  const inputClasses = (field: string) =>
    `w-full px-4 py-3 border-2 rounded-sm text-base focus:outline-none transition-all bg-white ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
        : "border-[var(--color-lma-warm-grey)] focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)]"
    }`;

  return (
    <div className="min-h-screen bg-[var(--color-lma-warm-white)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--color-lma-warm-grey)]">
        <div className="container flex items-center justify-between py-3">
          <Link href="/">
            <img src={LOGO_URL} alt="Local Money Advisor" className="h-8 sm:h-10" />
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-sm font-semibold text-[var(--color-lma-mid-grey)] hover:text-[var(--color-lma-charcoal)] transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Back to Article
          </Link>
        </div>
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
      </header>

      {/* Hero */}
      <section className="relative h-[35vh] min-h-[280px] overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Professional advisory desk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="container">
            <h1
              className="text-white text-3xl sm:text-4xl font-bold leading-tight max-w-2xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Request Your Free Trust Quote
            </h1>
            <p className="text-white/80 text-base mt-3 max-w-xl">
              Discover how much you could save on a Family Asset Protection Trust with Local Money Advisor.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-14">
          {/* Left — Value Proposition */}
          <div>
            {/* Savings Banner */}
            <div className="bg-[var(--color-lma-charcoal)] text-white rounded-sm p-6 mb-8 flex items-start gap-4">
              <BadgePercent className="w-10 h-10 text-[var(--color-lma-red)] shrink-0 mt-1" />
              <div>
                <h2
                  className="text-xl font-bold mb-2 text-white"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Save Up to 50% on Your Trust
                </h2>
                <p className="text-white/80 text-sm leading-relaxed">
                  Local Money Advisor connects you directly with specialist legal providers, cutting out the high-street middleman. Our clients typically save between 40–50% compared to traditional solicitor fees, without compromising on quality or legal protection.
                </p>
              </div>
            </div>

            {/* How It Works */}
            <h2
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              How It Works
            </h2>
            <div className="space-y-6 mb-10">
              {[
                {
                  step: "1",
                  title: "Submit Your Details",
                  desc: "Complete the short form with your basic information. It takes less than two minutes.",
                },
                {
                  step: "2",
                  title: "Receive Your Personalised Quote",
                  desc: "A member of our team will review your situation and provide a no-obligation quote within 24 hours.",
                },
                {
                  step: "3",
                  title: "Speak With a Specialist",
                  desc: "We'll connect you with a qualified legal professional who will guide you through every step of the trust setup.",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-lma-red)] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-base mb-1">{item.title}</h4>
                    <p className="text-sm text-[var(--color-lma-mid-grey)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Signals */}
            <h2
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Why Choose Local Money Advisor?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Shield className="w-5 h-5" />, label: "Specialist Legal Providers" },
                { icon: <BadgePercent className="w-5 h-5" />, label: "Up to 50% Savings" },
                { icon: <Phone className="w-5 h-5" />, label: "Dedicated Personal Advisor" },
                { icon: <Clock className="w-5 h-5" />, label: "Quote Within 24 Hours" },
                { icon: <Users className="w-5 h-5" />, label: "Thousands of Families Helped" },
                { icon: <Home className="w-5 h-5" />, label: "Full Property Protection" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white border border-[var(--color-lma-warm-grey)] p-4 rounded-sm"
                >
                  <div className="text-[var(--color-lma-red)]">{item.icon}</div>
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Testimonial */}
            <blockquote className="border-l-4 border-[var(--color-lma-red)] bg-white pl-6 pr-4 py-5 mt-8 rounded-r-sm">
              <p className="text-base leading-relaxed italic text-[var(--color-lma-mid-grey)]">
                "We were quoted over £3,000 by our local solicitor. Local Money Advisor connected us with a specialist who set up our trust for just £1,495. The process was straightforward and we felt supported every step of the way."
              </p>
              <p className="text-xs font-semibold text-[var(--color-lma-charcoal)] mt-3">
                — David & Helen R., Surrey
              </p>
            </blockquote>
          </div>

          {/* Right — Quote Form */}
          <div>
            <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm sticky top-16">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Quote Request Received
                  </h3>
                  <p className="text-sm text-[var(--color-lma-mid-grey)] mb-4">
                    Thank you, {formData.firstName}. A member of our team will be in touch within 24 hours with your personalised quote.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors"
                  >
                    <ArrowLeft className="w-3 h-3" /> Return to Article
                  </Link>
                </div>
              ) : (
                <>
                  <h3
                    className="text-xl font-bold text-center mb-1"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Get Your Free Quote
                  </h3>
                  <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-6">
                    No obligation. No hidden fees.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold mb-1">First Name</label>
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => updateField("firstName", e.target.value)}
                          placeholder="John"
                          className={inputClasses("firstName")}
                        />
                        {errors.firstName && (
                          <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Last Name</label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => updateField("lastName", e.target.value)}
                          placeholder="Smith"
                          className={inputClasses("lastName")}
                        />
                        {errors.lastName && (
                          <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        placeholder="your@email.com"
                        className={inputClasses("email")}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        placeholder="07700 900123 or +44 7700 900123"
                        className={inputClasses("phone")}
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">Property Type</label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => updateField("propertyType", e.target.value)}
                        className={inputClasses("propertyType")}
                      >
                        <option value="">Select property type...</option>
                        <option value="detached">Detached House</option>
                        <option value="semi-detached">Semi-Detached House</option>
                        <option value="terraced">Terraced House</option>
                        <option value="flat">Flat / Apartment</option>
                        <option value="bungalow">Bungalow</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.propertyType && (
                        <p className="text-xs text-red-500 mt-1">{errors.propertyType}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Estimated Property Value{" "}
                        <span className="font-normal text-[var(--color-lma-mid-grey)]">(optional)</span>
                      </label>
                      <select
                        value={formData.estimatedValue}
                        onChange={(e) => updateField("estimatedValue", e.target.value)}
                        className={`w-full px-4 py-3 border-2 border-[var(--color-lma-warm-grey)] rounded-sm text-base focus:outline-none focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)] transition-all bg-white`}
                      >
                        <option value="">Select range...</option>
                        <option value="under-200k">Under £200,000</option>
                        <option value="200k-400k">£200,000 – £400,000</option>
                        <option value="400k-600k">£400,000 – £600,000</option>
                        <option value="600k-800k">£600,000 – £800,000</option>
                        <option value="800k-1m">£800,000 – £1,000,000</option>
                        <option value="over-1m">Over £1,000,000</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Additional Information{" "}
                        <span className="font-normal text-[var(--color-lma-mid-grey)]">(optional)</span>
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => updateField("message", e.target.value)}
                        placeholder="Tell us about your situation..."
                        rows={3}
                        className="w-full px-4 py-3 border-2 border-[var(--color-lma-warm-grey)] rounded-sm text-base focus:outline-none focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)] transition-all bg-white resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3 px-6 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold rounded-sm flex items-center justify-center gap-2 transition-colors text-base disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                        </>
                      ) : (
                        <>
                          Request My Free Quote <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[var(--color-lma-mid-grey)] text-center">
                      Your information is secure and will never be shared with third parties.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[var(--color-lma-charcoal)] text-white/60">
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
        <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src={LOGO_URL} alt="Local Money Advisor" className="h-7 brightness-0 invert opacity-60" />
          <p className="text-xs">
            &copy; 2026 Local Money Advisor. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
