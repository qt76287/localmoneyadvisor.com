/*
 * LpaPage — Lasting Power of Attorney lead generation page
 * Slug: /lasting-power-of-attorney-guide
 * Design: Broadsheet editorial — same scheme as AdvertorialPage
 *         Navy/deep blue accent for trust, LMA red for CTAs
 * FCA note: Page provides information and referral only. No financial advice given.
 */
import { useState, useCallback } from "react";
import { Link } from "wouter";
import {
  ChevronRight,
  ChevronDown,
  Check,
  Loader2,
  ArrowLeft,
  AlertTriangle,
  Shield,
  Users,
  FileText,
  Heart,
  Home,
  Clock,
  Phone,
} from "lucide-react";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/hero-lpa-bDwW84Bc6EhxtDiBRjmtDr.webp";
const LOGO_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/LMAlogo_20b071a3.png";

// ─── Validation ────────────────────────────────────────────────────────────
function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
}
function validateUKPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  return /^(?:0|\+44)7\d{9}$/.test(cleaned) || /^(?:0|\+44)[123]\d{8,9}$/.test(cleaned);
}
function validatePostcode(pc: string): boolean {
  return /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(pc.trim());
}

// ─── Multi-step LPA Form ────────────────────────────────────────────────────
function LpaForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    lpaType: "",
    lpaFor: "",
    existingLpa: "",
    reason: "",
    additionalInterests: [] as string[],
    name: "",
    phone: "",
    email: "",
    postcode: "",
    contactTime: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = useCallback((field: string, value: string | boolean | string[]) => {
    setFormData((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  }, []);

  const toggleInterest = (val: string) => {
    setFormData((p) => ({
      ...p,
      additionalInterests: p.additionalInterests.includes(val)
        ? p.additionalInterests.filter((v) => v !== val)
        : [...p.additionalInterests, val],
    }));
  };

  const radioBtn = (field: string, value: string, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => update(field, value)}
      className={`w-full text-left px-4 py-3 border-2 rounded-sm text-sm font-medium transition-all ${
        (formData as Record<string, unknown>)[field] === value
          ? "border-[var(--color-lma-red)] bg-red-50 text-[var(--color-lma-charcoal)]"
          : "border-[var(--color-lma-warm-grey)] bg-white hover:border-gray-300 text-[var(--color-lma-charcoal)]"
      }`}
    >
      <span className="flex items-center gap-3">
        <span
          className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
            (formData as Record<string, unknown>)[field] === value
              ? "border-[var(--color-lma-red)]"
              : "border-gray-300"
          }`}
        >
          {(formData as Record<string, unknown>)[field] === value && (
            <span className="w-2 h-2 rounded-full bg-[var(--color-lma-red)]" />
          )}
        </span>
        {label}
      </span>
    </button>
  );

  const checkBtn = (value: string, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => toggleInterest(value)}
      className={`w-full text-left px-4 py-3 border-2 rounded-sm text-sm font-medium transition-all ${
        formData.additionalInterests.includes(value)
          ? "border-[var(--color-lma-red)] bg-red-50 text-[var(--color-lma-charcoal)]"
          : "border-[var(--color-lma-warm-grey)] bg-white hover:border-gray-300 text-[var(--color-lma-charcoal)]"
      }`}
    >
      <span className="flex items-center gap-3">
        <span
          className={`w-4 h-4 border-2 rounded-sm flex-shrink-0 flex items-center justify-center ${
            formData.additionalInterests.includes(value)
              ? "border-[var(--color-lma-red)] bg-[var(--color-lma-red)]"
              : "border-gray-300"
          }`}
        >
          {formData.additionalInterests.includes(value) && (
            <Check className="w-3 h-3 text-white" />
          )}
        </span>
        {label}
      </span>
    </button>
  );

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border-2 rounded-sm text-base focus:outline-none transition-all bg-white ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-[var(--color-lma-warm-grey)] focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)]"
    }`;

  const stepIndicator = (
    <div className="flex items-center justify-center gap-2 mb-6">
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className="flex items-center gap-1.5">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              s < step || submitted
                ? "bg-[var(--color-lma-red)] text-white"
                : s === step
                ? "bg-[var(--color-lma-charcoal)] text-white"
                : "bg-[var(--color-lma-warm-grey)] text-[var(--color-lma-mid-grey)]"
            }`}
          >
            {s < step || submitted ? <Check className="w-3 h-3" /> : s}
          </div>
          {s < 4 && (
            <div
              className={`w-6 h-0.5 transition-all ${
                s < step ? "bg-[var(--color-lma-red)]" : "bg-[var(--color-lma-warm-grey)]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  const nextBtn = (label: string, disabled: boolean, onClick: () => void) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`w-full mt-5 py-3 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
        !disabled
          ? "bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white"
          : "bg-gray-100 text-gray-400 cursor-not-allowed"
      }`}
    >
      {label} <ChevronRight className="w-4 h-4" />
    </button>
  );

  const backBtn = (onClick: () => void) => (
    <button
      type="button"
      onClick={onClick}
      className="w-full mt-2 py-2 text-sm text-[var(--color-lma-mid-grey)] hover:text-[var(--color-lma-charcoal)] flex items-center justify-center gap-1 transition-colors"
    >
      <ArrowLeft className="w-3 h-3" /> Back
    </button>
  );

  const handleSubmit = async () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Required";
    if (!validateUKPhone(formData.phone)) newErrors.phone = "Please enter a valid UK phone number";
    if (!validateEmail(formData.email)) newErrors.email = "Please enter a valid email address";
    if (!validatePostcode(formData.postcode)) newErrors.postcode = "Please enter a valid UK postcode";
    if (!formData.consent) newErrors.consent = "Please confirm your consent to proceed";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-4">
        {stepIndicator}
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)" }}>
          Thank You — Your Enquiry Has Been Received
        </h3>
        <p className="text-sm text-[var(--color-lma-mid-grey)] mb-3 leading-relaxed">
          A suitable provider will review your enquiry and contact you to discuss your Lasting Power of Attorney options.
        </p>
        <p className="text-sm font-semibold text-[var(--color-lma-charcoal)] mb-1">They may ask about:</p>
        <ul className="text-sm text-[var(--color-lma-mid-grey)] text-left list-disc list-inside mb-4 space-y-1">
          <li>Who the LPA is for</li>
          <li>Which type of LPA you need</li>
          <li>Who you want to appoint as attorneys</li>
          <li>Whether you also need Will or estate planning support</li>
        </ul>
        <p className="text-xs text-[var(--color-lma-mid-grey)] italic">
          Please keep your phone nearby, as many providers try to contact new enquiries promptly.
        </p>
      </div>
    );
  }

  return (
    <div>
      {stepIndicator}

      {/* Step 1 — Your Situation */}
      {step === 1 && (
        <div className="animate-in fade-in duration-300 space-y-5">
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">What are you looking for help with?</p>
            <div className="space-y-2">
              {[
                ["property-financial", "Property & Financial Affairs LPA"],
                ["health-welfare", "Health & Welfare LPA"],
                ["both", "Both types of LPA"],
                ["not-sure", "Not sure yet"],
              ].map(([v, l]) => radioBtn("lpaType", v, l))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">Who is the LPA for?</p>
            <div className="space-y-2">
              {[
                ["me", "Me"],
                ["me-partner", "Me and my spouse/partner"],
                ["parent", "My parent"],
                ["family-member", "Another family member"],
                ["someone-else", "Someone else"],
              ].map(([v, l]) => radioBtn("lpaFor", v, l))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">Do you already have any LPAs in place?</p>
            <div className="space-y-2">
              {[["yes", "Yes"], ["no", "No"], ["not-sure-lpa", "Not sure"]].map(([v, l]) =>
                radioBtn("existingLpa", v, l)
              )}
            </div>
          </div>
          {nextBtn("Continue", !formData.lpaType || !formData.lpaFor || !formData.existingLpa, () => setStep(2))}
        </div>
      )}

      {/* Step 2 — Your Priorities */}
      {step === 2 && (
        <div className="animate-in fade-in duration-300 space-y-5">
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">What prompted you to look into LPAs?</p>
            <div className="space-y-2">
              {[
                ["planning-ahead", "Planning ahead"],
                ["health-concerns", "Health concerns"],
                ["helping-parents", "Helping elderly parents"],
                ["recent-diagnosis", "Recent diagnosis"],
                ["family-recommendation", "Family recommendation"],
                ["care-planning", "Care planning"],
                ["other", "Other"],
              ].map(([v, l]) => radioBtn("reason", v, l))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">
              Are you also interested in help with any of the following?{" "}
              <span className="font-normal text-[var(--color-lma-mid-grey)]">(select all that apply)</span>
            </p>
            <div className="space-y-2">
              {[
                ["will-writing", "Will writing"],
                ["estate-planning", "Estate planning"],
                ["trusts-protection", "Trusts / property protection"],
                ["probate", "Probate"],
                ["not-now", "Not right now"],
              ].map(([v, l]) => checkBtn(v, l))}
            </div>
          </div>
          {nextBtn("Continue", !formData.reason, () => setStep(3))}
          {backBtn(() => setStep(1))}
        </div>
      )}

      {/* Step 3 — Contact Details */}
      {step === 3 && (
        <div className="animate-in fade-in duration-300 space-y-4">
          <div>
            <label className="block text-xs font-bold mb-1">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="John Smith"
              className={inputClass("name")}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="07700 900123"
              className={inputClass("phone")}
            />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="your@email.com"
              className={inputClass("email")}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Postcode</label>
            <input
              type="text"
              value={formData.postcode}
              onChange={(e) => update("postcode", e.target.value.toUpperCase())}
              placeholder="SW1A 1AA"
              className={inputClass("postcode")}
            />
            {errors.postcode && <p className="text-xs text-red-500 mt-1">{errors.postcode}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Best time to contact</label>
            <div className="grid grid-cols-2 gap-2">
              {[["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"], ["anytime", "Anytime"]].map(
                ([v, l]) => radioBtn("contactTime", v, l)
              )}
            </div>
          </div>
          {nextBtn(
            "Review & Submit",
            !formData.name.trim() || !validateUKPhone(formData.phone) || !validateEmail(formData.email) || !validatePostcode(formData.postcode),
            () => setStep(4)
          )}
          {backBtn(() => setStep(2))}
        </div>
      )}

      {/* Step 4 — Consent */}
      {step === 4 && (
        <div className="animate-in fade-in duration-300 space-y-5">
          <div className="bg-[var(--color-lma-warm-grey)] rounded-sm p-4 text-sm space-y-1">
            <p><span className="font-bold">Name:</span> {formData.name}</p>
            <p><span className="font-bold">Phone:</span> {formData.phone}</p>
            <p><span className="font-bold">Email:</span> {formData.email}</p>
            <p><span className="font-bold">Postcode:</span> {formData.postcode}</p>
            <p><span className="font-bold">LPA type:</span> {formData.lpaType}</p>
            <p><span className="font-bold">LPA for:</span> {formData.lpaFor}</p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => update("consent", !formData.consent)}
              className={`w-full text-left px-4 py-4 border-2 rounded-sm text-sm transition-all ${
                formData.consent
                  ? "border-[var(--color-lma-red)] bg-red-50"
                  : errors.consent
                  ? "border-red-400"
                  : "border-[var(--color-lma-warm-grey)] bg-white"
              }`}
            >
              <span className="flex items-start gap-3">
                <span
                  className={`w-5 h-5 border-2 rounded-sm flex-shrink-0 mt-0.5 flex items-center justify-center ${
                    formData.consent ? "border-[var(--color-lma-red)] bg-[var(--color-lma-red)]" : "border-gray-300"
                  }`}
                >
                  {formData.consent && <Check className="w-3 h-3 text-white" />}
                </span>
                <span className="leading-relaxed text-[var(--color-lma-mid-grey)]">
                  By submitting this form, I agree that my details may be used to contact me about my enquiry and may be shared with a suitable estate planning or legal services provider who can assist me. I am under no obligation to proceed.
                </span>
              </span>
            </button>
            {errors.consent && <p className="text-xs text-red-500 mt-1">{errors.consent}</p>}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!formData.consent || submitting}
            className={`w-full py-3 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
              formData.consent && !submitting
                ? "bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {submitting ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
            ) : (
              <><Check className="w-4 h-4" /> Submit My Enquiry</>
            )}
          </button>
          {backBtn(() => setStep(3))}
        </div>
      )}
    </div>
  );
}

// ─── FAQ Accordion ──────────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--color-lma-warm-grey)]">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-4 text-left gap-4"
      >
        <span className="font-semibold text-base text-[var(--color-lma-charcoal)]">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-[var(--color-lma-mid-grey)] flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="pb-4 text-sm leading-relaxed text-[var(--color-lma-mid-grey)]">{a}</p>
      )}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────
export default function LpaPage() {
  return (
    <div className="min-h-screen bg-[var(--color-lma-warm-white)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--color-lma-warm-grey)] sticky top-0 z-40">
        <div className="container flex items-center justify-between py-3">
          <Link href="/">
            <img src={LOGO_URL} alt="Local Money Advisor" className="h-8 sm:h-10" />
          </Link>
          <nav className="hidden sm:flex items-center gap-6">
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">Estate Planning</span>
            <span className="text-[var(--color-lma-warm-grey)]">|</span>
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">Lasting Power of Attorney</span>
            <span className="text-[var(--color-lma-warm-grey)]">|</span>
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">Family Trusts</span>
          </nav>
        </div>
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
      </header>

      {/* Hero */}
      <section className="relative h-[48vh] min-h-[340px] overflow-hidden">
        <img src={HERO_IMG} alt="Couple reviewing documents with adviser" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="container">
            <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">Later-Life Planning</p>
            <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl" style={{ fontFamily: "var(--font-serif)" }}>
              Protect Your Family With a Lasting Power of Attorney
            </h1>
            <p className="text-white/80 text-base mt-3 max-w-2xl">
              Arrange professional help with your Lasting Power of Attorney without unnecessary solicitor costs or the risk of completing complex forms alone.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="#lpa-form" className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm">
                Get LPA Help &amp; Pricing <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#what-is-lpa" className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm border border-white/40">
                Check Which LPA You Need <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            <p className="text-white/60 text-xs mt-4">Free initial enquiry. No obligation. Your details are passed to a suitable provider who can explain your options.</p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="container py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-14">
          {/* Article Column */}
          <article>

            {/* Supporting bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {[
                { icon: <Users className="w-4 h-4" />, text: "Choose who can make decisions if you lose capacity" },
                { icon: <FileText className="w-4 h-4" />, text: "Cover finances, property, health and welfare" },
                { icon: <Clock className="w-4 h-4" />, text: "Avoid delays, confusion and Court of Protection problems" },
                { icon: <Shield className="w-4 h-4" />, text: "Get guidance from an estate planning specialist" },
                { icon: <Heart className="w-4 h-4" />, text: "Suitable for individuals and couples" },
                { icon: <Home className="w-4 h-4" />, text: "Important for homeowners and older relatives" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white border border-[var(--color-lma-warm-grey)] p-4 rounded-sm">
                  <span className="text-[var(--color-lma-red)] mt-0.5 flex-shrink-0">{item.icon}</span>
                  <span className="text-sm text-[var(--color-lma-charcoal)]">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Problem Section */}
            <section className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                What Happens If You Lose Capacity Without an LPA?
              </h2>
              <p className="text-base leading-relaxed mb-6 drop-cap">
                Most people assume their spouse, partner or children could automatically step in if something happened to them. In reality, without a registered Lasting Power of Attorney, loved ones may face delays, restrictions and additional legal steps before they can help manage your affairs.
              </p>
              <div className="bg-amber-50 border-l-4 border-amber-400 p-5 rounded-r-sm mb-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-sm text-amber-900 mb-2">Without an LPA in place, your family may face:</p>
                    <ul className="space-y-1 text-sm text-amber-800">
                      {[
                        "Inability to access bank accounts on your behalf",
                        "Difficulty managing bills and financial decisions",
                        "Challenges with health and care decisions",
                        "A lengthy Court of Protection application process",
                        "A process that can be stressful, slow and expensive",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-600 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <a href="#lpa-form" className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm">
                Find Out How to Put LPAs in Place <ChevronRight className="w-4 h-4" />
              </a>
            </section>

            {/* What Is an LPA */}
            <section id="what-is-lpa" className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                What Is a Lasting Power of Attorney?
              </h2>
              <p className="text-base leading-relaxed mb-6">
                A Lasting Power of Attorney is a legal document that allows you to appoint people you trust to make decisions for you if you are unable to make them yourself. There are two main types, each covering a different area of your life.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white border-t-4 border-[var(--color-lma-red)] p-5 rounded-sm shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Home className="w-5 h-5 text-[var(--color-lma-red)]" />
                    <h3 className="font-bold text-base" style={{ fontFamily: "var(--font-serif)" }}>Property &amp; Financial Affairs</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[var(--color-lma-mid-grey)]">
                    {["Managing bank accounts", "Paying bills", "Dealing with pensions and benefits", "Managing property", "Handling savings and investments"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[var(--color-lma-red)] mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border-t-4 border-blue-600 p-5 rounded-sm shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Heart className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold text-base" style={{ fontFamily: "var(--font-serif)" }}>Health &amp; Welfare</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-[var(--color-lma-mid-grey)]">
                    {["Medical treatment", "Care arrangements", "Daily routine", "Where you live", "Life-sustaining treatment decisions"].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <a href="#lpa-form" className="inline-flex items-center gap-2 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors">
                Check the Right LPA Option for You <ChevronRight className="w-4 h-4" />
              </a>
            </section>

            {/* Comparison Table */}
            <section className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                Solicitor, Estate Planner or DIY — What's the Difference?
              </h2>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[var(--color-lma-charcoal)] text-white">
                      <th className="text-left p-3 font-semibold">Option</th>
                      <th className="text-left p-3 font-semibold">Typical Experience</th>
                      <th className="text-left p-3 font-semibold">Best For</th>
                      <th className="text-left p-3 font-semibold">Things to Consider</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white border-b border-[var(--color-lma-warm-grey)]">
                      <td className="p-3 font-semibold">Solicitor</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">Formal legal service, often office-based, usually higher cost</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">Complex legal situations</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">Can be more expensive and may feel less accessible for straightforward LPA needs</td>
                    </tr>
                    <tr className="bg-red-50 border-b border-[var(--color-lma-warm-grey)]">
                      <td className="p-3 font-semibold text-[var(--color-lma-red)]">Estate Planner ✓</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">Practical guidance focused on Wills, LPAs and later-life planning</td>
                      <td className="p-3 font-semibold text-[var(--color-lma-charcoal)]">Individuals and couples wanting clear support at sensible cost</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">Make sure the provider has a clear process and experience preparing LPAs</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-3 font-semibold">DIY via Gov.uk</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">Complete the forms yourself through the official route</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">People confident handling legal forms alone</td>
                      <td className="p-3 text-[var(--color-lma-mid-grey)]">No personal advice, no drafting support, and mistakes can cause rejection or delay</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-[var(--color-lma-mid-grey)] leading-relaxed mb-4">
                For many straightforward cases, an estate planner can offer a practical middle ground: more support than doing it yourself, but without the higher cost often associated with traditional solicitors. LPA applications can be rejected because of errors such as missing information, unclear details or signing mistakes, causing delay and additional stress for families.
              </p>
              <a href="#lpa-form" className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm">
                Get Help Completing Your LPA Correctly <ChevronRight className="w-4 h-4" />
              </a>
            </section>

            {/* Why Professional Support */}
            <section className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                Why Many People Choose Guided LPA Support
              </h2>
              <p className="text-base leading-relaxed mb-5">
                A professionally guided LPA service can help you avoid common issues and make sure the documents reflect your wishes clearly.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  "Guidance on which LPAs you need",
                  "Help choosing attorneys",
                  "Support with replacement attorneys",
                  "Guidance on signing order and witnessing",
                  "Reduced risk of avoidable errors",
                  "Clear explanation of the process",
                  "Support for couples and family situations",
                  "Help understanding registration steps",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-[var(--color-lma-red)] mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <a href="#lpa-form" className="inline-flex items-center gap-2 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors">
                Speak to an LPA Specialist <ChevronRight className="w-4 h-4" />
              </a>
            </section>

            {/* DIY Risk */}
            <section className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)" }}>
                Thinking of Doing It Yourself?
              </h2>
              <p className="text-base leading-relaxed mb-4">
                You can apply for a Lasting Power of Attorney through the official government route, and for some people this may be suitable. However, DIY may not be ideal if you are unsure about:
              </p>
              <div className="bg-white border border-[var(--color-lma-warm-grey)] p-5 rounded-sm mb-4">
                <ul className="space-y-2 text-sm text-[var(--color-lma-mid-grey)]">
                  {[
                    "Which attorneys to appoint",
                    "Whether attorneys should act jointly or jointly and severally",
                    "How to appoint replacement attorneys",
                    "What instructions or preferences to include",
                    "The correct signing and witnessing process",
                    "How to avoid mistakes that could delay registration",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-[var(--color-lma-mid-grey)] leading-relaxed mb-5">
                DIY can save on professional fees, but it does mean you are responsible for getting the details right. If the application is rejected, this can delay the process and may create extra stress at exactly the wrong time.
              </p>
              <a href="#lpa-form" className="inline-flex items-center gap-2 bg-[var(--color-lma-charcoal)] hover:bg-black text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm">
                Avoid DIY Mistakes — Get Guided Support <ChevronRight className="w-4 h-4" />
              </a>
            </section>

            {/* Why Now */}
            <section className="mb-10">
              <div className="bg-[var(--color-lma-charcoal)] text-white rounded-sm p-7">
                <h2 className="text-xl sm:text-2xl font-bold mb-3 text-white" style={{ fontFamily: "var(--font-serif)" }}>
                  Why Arrange an LPA Now?
                </h2>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  LPAs are usually put in place while you still have mental capacity. Once capacity is lost, it may be too late to make one, and family members may need to apply to the Court of Protection instead.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "Gives chosen people authority to help",
                    "Can reduce family stress later",
                    "Helps avoid uncertainty",
                    "Useful for both health and financial decisions",
                    "Important for couples, homeowners and older relatives",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-white/80">
                      <Check className="w-4 h-4 text-[var(--color-lma-red)] mt-0.5 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ */}
            <section className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)" }}>
                Frequently Asked Questions
              </h2>
              <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm px-5">
                {[
                  {
                    q: "Do I need both types of LPA?",
                    a: "Many people choose both because they cover different areas. Property & Financial Affairs covers money and assets. Health & Welfare covers care and medical decisions.",
                  },
                  {
                    q: "Can my spouse or children act automatically?",
                    a: "Not always. Being married or being someone's child does not automatically give authority to manage finances or make certain decisions.",
                  },
                  {
                    q: "Can I do an LPA myself?",
                    a: "Yes, you can use the official government route. However, you will be responsible for completing the forms correctly and arranging signing, witnessing and registration.",
                  },
                  {
                    q: "Why use an estate planner instead of a solicitor?",
                    a: "For many straightforward LPA cases, an estate planner may offer a more practical and cost-effective service than a traditional solicitor, while still giving guided support through the process.",
                  },
                  {
                    q: "What happens if an LPA is rejected?",
                    a: "If an application is rejected, it can cause delay and may require corrections or resubmission. This is one reason many people prefer guided support.",
                  },
                  {
                    q: "Is there a government fee?",
                    a: "Yes. There is an Office of the Public Guardian registration fee per LPA, unless the applicant qualifies for a reduction or exemption. Please speak to a provider for current fee information.",
                  },
                ].map((faq, i) => (
                  <FaqItem key={i} q={faq.q} a={faq.a} />
                ))}
              </div>
            </section>

            {/* Final CTA */}
            <div className="text-center">
              <a href="#lpa-form" className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-4 px-10 rounded-sm transition-colors text-base">
                Get LPA Help &amp; Pricing <ChevronRight className="w-5 h-5" />
              </a>
              <p className="text-xs text-[var(--color-lma-mid-grey)] mt-3">
                Free initial enquiry. No obligation. Your details are passed to a suitable provider who can explain your options.
              </p>
            </div>

            {/* Also interested in trusts? */}
            <div className="mt-8 text-center border-t border-[var(--color-lma-warm-grey)] pt-6">
              <p className="text-sm text-[var(--color-lma-mid-grey)] mb-2">Also interested in protecting your property?</p>
              <Link href="/" className="inline-flex items-center gap-1 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors">
                Read about Family Asset Protection Trusts <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </article>

          {/* Sticky Sidebar Form */}
          <aside className="hidden lg:block">
            <div className="sticky top-20" id="lpa-form">
              <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm">
                <h3 className="text-xl font-bold text-center mb-1" style={{ fontFamily: "var(--font-serif)" }}>
                  Get Help With Your LPA
                </h3>
                <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-5">
                  It only takes around 60 seconds. There is no obligation.
                </p>
                <LpaForm />
              </div>
              <div className="mt-4 bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-[var(--color-lma-red)]" />
                  <span className="text-xs font-bold text-[var(--color-lma-charcoal)]">What happens next?</span>
                </div>
                <p className="text-xs text-[var(--color-lma-mid-grey)] leading-relaxed">
                  A suitable estate planning specialist will review your enquiry and contact you to discuss your options. There is no obligation to proceed.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Mobile Form */}
        <div className="lg:hidden mt-10" id="lpa-form-mobile">
          <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm">
            <h3 className="text-xl font-bold text-center mb-1" style={{ fontFamily: "var(--font-serif)" }}>
              Get Help With Your LPA
            </h3>
            <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-5">
              It only takes around 60 seconds. There is no obligation.
            </p>
            <LpaForm />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[var(--color-lma-charcoal)] text-white/60">
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
        <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <img src={LOGO_URL} alt="Local Money Advisor" className="h-7 brightness-0 invert opacity-60" />
          <p className="text-xs text-center">
            &copy; 2026 Local Money Advisor. All rights reserved. &nbsp;|&nbsp; This page provides information and referral services only. No financial advice is given.
          </p>
        </div>
      </footer>
    </div>
  );
}
