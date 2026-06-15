/*
 * AdviserReviewPage — Financial Adviser lead generation page
 * Slug: /free-adviser-review
 * Design: Broadsheet editorial — same scheme as AdvertorialPage / LpaPage
 * FCA compliance: LMA acts as introducer only. No regulated financial advice given.
 * Lead grading: A (≥£250k assets), B (£100k–£250k), C (<£100k / general)
 */
import { useState, useCallback } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import {
  ChevronRight,
  ChevronDown,
  Check,
  Loader2,
  ArrowLeft,
  TrendingUp,
  PiggyBank,
  BarChart2,
  Briefcase,
  Gift,
  Shield,
  Star,
  Clock,
  Users,
  Phone,
} from "lucide-react";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/hero-adviser-3MouWFZVp8shLiArBzvWFs.webp";
const LOGO_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/LMAlogo_20b071a3.png";

// ─── Validation ─────────────────────────────────────────────────────────────
function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
}
function validateUKPhone(phone: string) {
  const c = phone.replace(/[\s\-\(\)]/g, "");
  return /^(?:0|\+44)7\d{9}$/.test(c) || /^(?:0|\+44)[123]\d{8,9}$/.test(c);
}
function validatePostcode(pc: string) {
  return /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(pc.trim());
}

// ─── Lead Grading ────────────────────────────────────────────────────────────
type FormData = {
  adviceInterest: string[];
  pensionValueBand: string;
  savingsInvestmentBand: string;
  estateValueBand: string;
  homeowner: string;
  ageBand: string;
  employmentStatus: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  postcode: string;
  contactPreference: string;
  consent: boolean;
};

const GRADE_A_PENSION = ["£250,000 – £500,000", "£500,000+"];
const GRADE_A_SAVINGS = ["£250,000 – £500,000", "£500,000 – £1 Million", "£1 Million+"];
const GRADE_A_ESTATE = ["£1 Million – £2 Million", "£2 Million+"];
const GRADE_B_PENSION = ["£100,000 – £250,000"];
const GRADE_B_SAVINGS = ["£100,000 – £250,000"];
const GRADE_B_ESTATE = ["£500,000 – £1 Million"];

function computeLeadGrade(fd: FormData): "A" | "B" | "C" {
  if (
    GRADE_A_PENSION.includes(fd.pensionValueBand) ||
    GRADE_A_SAVINGS.includes(fd.savingsInvestmentBand) ||
    GRADE_A_ESTATE.includes(fd.estateValueBand)
  )
    return "A";
  if (
    GRADE_B_PENSION.includes(fd.pensionValueBand) ||
    GRADE_B_SAVINGS.includes(fd.savingsInvestmentBand) ||
    GRADE_B_ESTATE.includes(fd.estateValueBand)
  )
    return "B";
  return "C";
}

// ─── Shared UI helpers ───────────────────────────────────────────────────────
const RadioBtn = ({
  value,
  label,
  selected,
  onClick,
}: {
  value: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-left px-4 py-3 border-2 rounded-sm text-sm font-medium transition-all ${
      selected
        ? "border-[var(--color-lma-red)] bg-red-50 text-[var(--color-lma-charcoal)]"
        : "border-[var(--color-lma-warm-grey)] bg-white hover:border-gray-300 text-[var(--color-lma-charcoal)]"
    }`}
  >
    <span className="flex items-center gap-3">
      <span
        className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
          selected ? "border-[var(--color-lma-red)]" : "border-gray-300"
        }`}
      >
        {selected && <span className="w-2 h-2 rounded-full bg-[var(--color-lma-red)]" />}
      </span>
      {label}
    </span>
  </button>
);

const CheckBtn = ({
  value,
  label,
  selected,
  onClick,
}: {
  value: string;
  label: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-left px-4 py-3 border-2 rounded-sm text-sm font-medium transition-all ${
      selected
        ? "border-[var(--color-lma-red)] bg-red-50 text-[var(--color-lma-charcoal)]"
        : "border-[var(--color-lma-warm-grey)] bg-white hover:border-gray-300 text-[var(--color-lma-charcoal)]"
    }`}
  >
    <span className="flex items-center gap-3">
      <span
        className={`w-4 h-4 border-2 rounded-sm flex-shrink-0 flex items-center justify-center ${
          selected ? "border-[var(--color-lma-red)] bg-[var(--color-lma-red)]" : "border-gray-300"
        }`}
      >
        {selected && <Check className="w-3 h-3 text-white" />}
      </span>
      {label}
    </span>
  </button>
);

// ─── Multi-step Form ─────────────────────────────────────────────────────────
function AdviserForm({ selectedConcerns = [], concernToInterest = {} }: { selectedConcerns?: string[]; concernToInterest?: Record<string, string> }) {
  const [step, setStep] = useState(1);
  const preSelectedInterests = Array.from(
    new Set(selectedConcerns.map((c) => concernToInterest[c]).filter(Boolean))
  );
  const [fd, setFd] = useState<FormData>({
    adviceInterest: preSelectedInterests.length ? preSelectedInterests : [],
    pensionValueBand: "",
    savingsInvestmentBand: "",
    estateValueBand: "",
    homeowner: "",
    ageBand: "",
    employmentStatus: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    postcode: "",
    contactPreference: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // OTP state
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpError, setOtpError] = useState("");
  const [otpResendCooldown, setOtpResendCooldown] = useState(0);

  const sendOtp = trpc.twilio.sendOtp.useMutation();
  const verifyOtp = trpc.twilio.verifyOtp.useMutation();

  const handleSendOtp = async () => {
    setOtpError("");
    try {
      await sendOtp.mutateAsync({ phone: fd.phone });
      setOtpSent(true);
      setOtpResendCooldown(30);
      const timer = setInterval(() => {
        setOtpResendCooldown((c) => {
          if (c <= 1) { clearInterval(timer); return 0; }
          return c - 1;
        });
      }, 1000);
    } catch (err: unknown) {
      setOtpError(err instanceof Error ? err.message : "Failed to send code. Please try again.");
    }
  };

  const handleVerifyOtp = async () => {
    setOtpError("");
    try {
      const result = await verifyOtp.mutateAsync({ phone: fd.phone, code: otpCode });
      if (result.verified) {
        setOtpVerified(true);
      } else {
        setOtpError("Incorrect code. Please check the SMS and try again.");
      }
    } catch (err: unknown) {
      setOtpError(err instanceof Error ? err.message : "Verification failed. Please try again.");
    }
  };

  const set = useCallback((field: keyof FormData, value: string | boolean | string[]) => {
    setFd((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  }, []);

  const toggleInterest = (val: string) => {
    setFd((p) => ({
      ...p,
      adviceInterest: p.adviceInterest.includes(val)
        ? p.adviceInterest.filter((v) => v !== val)
        : [...p.adviceInterest, val],
    }));
  };

  const needsPension = fd.adviceInterest.some((v) =>
    ["Pension Review", "Retirement Planning"].includes(v)
  );
  const needsSavings = fd.adviceInterest.some((v) =>
    ["Savings & Investments", "Wealth Management"].includes(v)
  );
  const needsEstate = fd.adviceInterest.includes("Inheritance Tax Planning");

  const inputClass = (field: string) =>
    `w-full px-4 py-3 border-2 rounded-sm text-base focus:outline-none transition-all bg-white ${
      errors[field]
        ? "border-red-400 focus:border-red-500"
        : "border-[var(--color-lma-warm-grey)] focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)]"
    }`;

  const TOTAL_STEPS = 5;
  const stepIndicator = (
    <div className="flex items-center justify-center gap-1.5 mb-6">
      {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map((s) => (
        <div key={s} className="flex items-center gap-1">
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
          {s < TOTAL_STEPS && (
            <div
              className={`w-4 h-0.5 transition-all ${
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
    if (!fd.firstName.trim()) newErrors.firstName = "Required";
    if (!fd.lastName.trim()) newErrors.lastName = "Required";
    if (!validateUKPhone(fd.phone)) newErrors.phone = "Please enter a valid UK phone number";
    if (!validateEmail(fd.email)) newErrors.email = "Please enter a valid email address";
    if (!validatePostcode(fd.postcode)) newErrors.postcode = "Please enter a valid UK postcode";
    if (!fd.consent) newErrors.consent = "Please confirm your consent to proceed";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setSubmitting(true);
    // Compute lead grade (would be sent to CRM in production)
    const _grade = computeLeadGrade(fd);
    console.log("Lead grade:", _grade, fd);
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
          Your enquiry has been received. A suitable adviser may contact you to discuss your requirements and determine whether they can assist.
        </p>
        <p className="text-sm text-[var(--color-lma-mid-grey)] leading-relaxed">
          There is no obligation to proceed.
        </p>
      </div>
    );
  }

  return (
    <div>
      {stepIndicator}

      {/* Step 1 — Advice Interest */}
      {step === 1 && (
        <div className="animate-in fade-in duration-300 space-y-3">
          {selectedConcerns.length > 0 && (
            <div className="bg-red-50 border border-red-100 rounded-sm px-4 py-2 mb-2">
              <p className="text-xs text-[var(--color-lma-mid-grey)] mb-1">Your selected concerns:</p>
              <ul className="space-y-0.5">
                {selectedConcerns.map((c) => (
                  <li key={c} className="text-xs font-semibold text-[var(--color-lma-charcoal)] flex items-center gap-1.5">
                    <Check className="w-3 h-3 text-[var(--color-lma-red)] flex-shrink-0" />{c}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-sm font-bold mb-3 text-[var(--color-lma-charcoal)]">
            What would you like help with?{" "}
            <span className="font-normal text-[var(--color-lma-mid-grey)]">(select all that apply)</span>
          </p>
          {[
            "Pension Review",
            "Retirement Planning",
            "Savings & Investments",
            "Wealth Management",
            "Inheritance Tax Planning",
            "Financial Protection",
            "General Financial Review",
          ].map((v) => (
            <CheckBtn
              key={v}
              value={v}
              label={v}
              selected={fd.adviceInterest.includes(v)}
              onClick={() => toggleInterest(v)}
            />
          ))}
          {nextBtn("Continue", fd.adviceInterest.length === 0, () => setStep(2))}
        </div>
      )}

      {/* Step 2 — Dynamic Qualification */}
      {step === 2 && (
        <div className="animate-in fade-in duration-300 space-y-6">
          {needsPension && (
            <div>
              <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">
                Approximately how much do you currently have in pensions?
              </p>
              <div className="space-y-2">
                {["Under £50,000", "£50,000 – £100,000", "£100,000 – £250,000", "£250,000 – £500,000", "£500,000+", "Not Sure"].map(
                  (v) => (
                    <RadioBtn
                      key={v}
                      value={v}
                      label={v}
                      selected={fd.pensionValueBand === v}
                      onClick={() => set("pensionValueBand", v)}
                    />
                  )
                )}
              </div>
            </div>
          )}
          {needsSavings && (
            <div>
              <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">
                Approximately how much do you currently have in savings, ISAs or investments?
              </p>
              <div className="space-y-2">
                {["Under £25,000", "£25,000 – £50,000", "£50,000 – £100,000", "£100,000 – £250,000", "£250,000 – £500,000", "£500,000 – £1 Million", "£1 Million+", "Prefer Not To Say"].map(
                  (v) => (
                    <RadioBtn
                      key={v}
                      value={v}
                      label={v}
                      selected={fd.savingsInvestmentBand === v}
                      onClick={() => set("savingsInvestmentBand", v)}
                    />
                  )
                )}
              </div>
            </div>
          )}
          {needsEstate && (
            <div>
              <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">
                What is the approximate value of your estate?{" "}
                <span className="font-normal text-[var(--color-lma-mid-grey)]">(Include property, savings and investments.)</span>
              </p>
              <div className="space-y-2">
                {["Under £325,000", "£325,000 – £500,000", "£500,000 – £1 Million", "£1 Million – £2 Million", "£2 Million+", "Not Sure"].map(
                  (v) => (
                    <RadioBtn
                      key={v}
                      value={v}
                      label={v}
                      selected={fd.estateValueBand === v}
                      onClick={() => set("estateValueBand", v)}
                    />
                  )
                )}
              </div>
            </div>
          )}
          {!needsPension && !needsSavings && !needsEstate && (
            <p className="text-sm text-[var(--color-lma-mid-grey)] text-center py-4">
              No additional qualification questions for your selected areas.
            </p>
          )}
          {nextBtn(
            "Continue",
            (needsPension && !fd.pensionValueBand) ||
              (needsSavings && !fd.savingsInvestmentBand) ||
              (needsEstate && !fd.estateValueBand),
            () => setStep(3)
          )}
          {backBtn(() => setStep(1))}
        </div>
      )}

      {/* Step 3 — Personal Situation */}
      {step === 3 && (
        <div className="animate-in fade-in duration-300 space-y-5">
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">Are you a homeowner?</p>
            <div className="space-y-2">
              {[["yes", "Yes"], ["no", "No"]].map(([v, l]) => (
                <RadioBtn key={v} value={v} label={l} selected={fd.homeowner === v} onClick={() => set("homeowner", v)} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">Age Range</p>
            <div className="space-y-2">
              {["Under 40", "40–49", "50–59", "60–69", "70+"].map((v) => (
                <RadioBtn key={v} value={v} label={v} selected={fd.ageBand === v} onClick={() => set("ageBand", v)} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-bold mb-2 text-[var(--color-lma-charcoal)]">Current Status</p>
            <div className="space-y-2">
              {["Working Full Time", "Working Part Time", "Self Employed", "Business Owner", "Approaching Retirement", "Retired", "Other"].map(
                (v) => (
                  <RadioBtn key={v} value={v} label={v} selected={fd.employmentStatus === v} onClick={() => set("employmentStatus", v)} />
                )
              )}
            </div>
          </div>
          {nextBtn("Continue", !fd.homeowner || !fd.ageBand || !fd.employmentStatus, () => setStep(4))}
          {backBtn(() => setStep(2))}
        </div>
      )}

      {/* Step 4 — Contact Details + SMS Verification */}
      {step === 4 && (
        <div className="animate-in fade-in duration-300 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">First Name</label>
              <input
                type="text"
                value={fd.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                placeholder="John"
                className={inputClass("firstName")}
              />
              {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Last Name</label>
              <input
                type="text"
                value={fd.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                placeholder="Smith"
                className={inputClass("lastName")}
              />
              {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
            </div>
          </div>

          {/* Phone + OTP verification */}
          <div>
            <label className="block text-xs font-bold mb-1">Mobile Number</label>
            <div className="flex gap-2">
              <input
                type="tel"
                value={fd.phone}
                onChange={(e) => { set("phone", e.target.value); setOtpSent(false); setOtpVerified(false); setOtpCode(""); setOtpError(""); }}
                placeholder="07700 900123"
                disabled={otpVerified}
                className={`flex-1 ${inputClass("phone")} ${otpVerified ? "bg-green-50 border-green-400" : ""}`}
              />
              {!otpVerified && (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={!validateUKPhone(fd.phone) || sendOtp.isPending || otpResendCooldown > 0}
                  className={`px-3 py-2 text-xs font-semibold rounded-sm whitespace-nowrap transition-all ${
                    validateUKPhone(fd.phone) && !sendOtp.isPending && otpResendCooldown === 0
                      ? "bg-[var(--color-lma-red)] text-white hover:bg-[var(--color-lma-red-hover)]"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {sendOtp.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : otpResendCooldown > 0 ? `Resend (${otpResendCooldown}s)` : otpSent ? "Resend Code" : "Send Code"}
                </button>
              )}
            </div>
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            {otpVerified && (
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <Check className="w-3 h-3" /> Mobile number verified
              </p>
            )}
          </div>

          {/* OTP input — shown after code is sent and not yet verified */}
          {otpSent && !otpVerified && (
            <div className="bg-blue-50 border border-blue-200 rounded-sm p-4 space-y-3">
              <p className="text-xs text-blue-700 font-semibold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> A 6-digit code has been sent to {fd.phone}
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, "")); setOtpError(""); }}
                  placeholder="000000"
                  className="flex-1 px-4 py-3 border-2 border-blue-300 rounded-sm text-base text-center tracking-widest font-mono focus:outline-none focus:border-[var(--color-lma-red)]"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={otpCode.length !== 6 || verifyOtp.isPending}
                  className={`px-4 py-2 text-sm font-semibold rounded-sm transition-all ${
                    otpCode.length === 6 && !verifyOtp.isPending
                      ? "bg-[var(--color-lma-red)] text-white hover:bg-[var(--color-lma-red-hover)]"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {verifyOtp.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify"}
                </button>
              </div>
              {otpError && <p className="text-xs text-red-500">{otpError}</p>}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold mb-1">Email Address</label>
            <input
              type="email"
              value={fd.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="your@email.com"
              className={inputClass("email")}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Postcode</label>
            <input
              type="text"
              value={fd.postcode}
              onChange={(e) => set("postcode", e.target.value.toUpperCase())}
              placeholder="SW1A 1AA"
              className={inputClass("postcode")}
            />
            {errors.postcode && <p className="text-xs text-red-500 mt-1">{errors.postcode}</p>}
          </div>
          <div>
            <p className="text-xs font-bold mb-2">Best time to contact</p>
            <div className="grid grid-cols-2 gap-2">
              {[["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"], ["anytime", "Anytime"]].map(
                ([v, l]) => (
                  <RadioBtn key={v} value={v} label={l} selected={fd.contactPreference === v} onClick={() => set("contactPreference", v)} />
                )
              )}
            </div>
          </div>
          {nextBtn(
            "Review & Submit",
            !fd.firstName.trim() ||
              !fd.lastName.trim() ||
              !otpVerified ||
              !validateEmail(fd.email) ||
              !validatePostcode(fd.postcode),
            () => setStep(5)
          )}
          {!otpVerified && validateUKPhone(fd.phone) && !otpSent && (
            <p className="text-xs text-[var(--color-lma-mid-grey)] text-center mt-1">
              Please verify your mobile number to continue.
            </p>
          )}
          {backBtn(() => setStep(3))}
        </div>
      )}

      {/* Step 5 — Consent */}
      {step === 5 && (
        <div className="animate-in fade-in duration-300 space-y-5">
          <div className="bg-[var(--color-lma-warm-grey)] rounded-sm p-4 text-sm space-y-1">
            <p>
              <span className="font-bold">Name:</span> {fd.firstName} {fd.lastName}
            </p>
            <p>
              <span className="font-bold">Phone:</span> {fd.phone}
            </p>
            <p>
              <span className="font-bold">Email:</span> {fd.email}
            </p>
            <p>
              <span className="font-bold">Postcode:</span> {fd.postcode}
            </p>
            <p>
              <span className="font-bold">Areas of interest:</span> {fd.adviceInterest.join(", ")}
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => set("consent", !fd.consent)}
              className={`w-full text-left px-4 py-4 border-2 rounded-sm text-sm transition-all ${
                fd.consent
                  ? "border-[var(--color-lma-red)] bg-red-50"
                  : errors.consent
                  ? "border-red-400"
                  : "border-[var(--color-lma-warm-grey)] bg-white"
              }`}
            >
              <span className="flex items-start gap-3">
                <span
                  className={`w-5 h-5 border-2 rounded-sm flex-shrink-0 mt-0.5 flex items-center justify-center ${
                    fd.consent ? "border-[var(--color-lma-red)] bg-[var(--color-lma-red)]" : "border-gray-300"
                  }`}
                >
                  {fd.consent && <Check className="w-3 h-3 text-white" />}
                </span>
                <span className="leading-relaxed text-[var(--color-lma-mid-grey)]">
                  I agree to be contacted regarding my enquiry and understand that Local Money Advisor may introduce me to a regulated financial adviser.
                </span>
              </span>
            </button>
            {errors.consent && <p className="text-xs text-red-500 mt-1">{errors.consent}</p>}
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!fd.consent || submitting}
            className={`w-full py-3 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
              fd.consent && !submitting
                ? "bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
              </>
            ) : (
              <>
                <Check className="w-4 h-4" /> Submit My Enquiry
              </>
            )}
          </button>
          {backBtn(() => setStep(4))}
        </div>
      )}
    </div>
  );
}

// ─── FAQ Accordion ───────────────────────────────────────────────────────────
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
          className={`w-5 h-5 text-[var(--color-lma-mid-grey)] flex-shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <p className="pb-4 text-sm leading-relaxed text-[var(--color-lma-mid-grey)]">{a}</p>
      )}
    </div>
  );
}

// ─── Advice Area Cards ───────────────────────────────────────────────────────
const ADVICE_AREAS = [
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Pension Review",
    desc: "Review existing pensions and retirement options.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Retirement Planning",
    desc: "Understand whether you're on track for retirement.",
  },
  {
    icon: <PiggyBank className="w-6 h-6" />,
    title: "Savings & Investments",
    desc: "Review ISAs, savings and investment portfolios.",
  },
  {
    icon: <BarChart2 className="w-6 h-6" />,
    title: "Wealth Management",
    desc: "Professional guidance for larger portfolios and complex situations.",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Inheritance Tax Planning",
    desc: "Understand options for passing wealth to future generations.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Financial Protection",
    desc: "Life cover and financial resilience planning.",
  },
];

// ─── Main Page ───────────────────────────────────────────────────────────────
const CONCERNS = [
  "Will I have enough money to retire comfortably?",
  "Are my pensions performing properly?",
  "Are my savings and investments working hard enough?",
  "Could inheritance tax affect my family?",
  "Am I paying too much tax?",
  "What happens to my money if I need care?",
  "I just want a general financial review",
];

const CONCERN_TO_INTEREST: Record<string, string> = {
  "Will I have enough money to retire comfortably?": "Retirement Planning",
  "Are my pensions performing properly?": "Pension Review",
  "Are my savings and investments working hard enough?": "Savings & Investments",
  "Could inheritance tax affect my family?": "Inheritance Tax Planning",
  "Am I paying too much tax?": "General Financial Review",
  "What happens to my money if I need care?": "General Financial Review",
  "I just want a general financial review": "General Financial Review",
};

export default function AdviserReviewPage() {
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) => {
      if (prev.includes(concern)) return prev.filter((c) => c !== concern);
      if (prev.length >= 3) return prev; // cap at 3
      return [...prev, concern];
    });
  };

  const handleConcernContinue = () => {
    const el = document.getElementById("adviser-form") || document.getElementById("adviser-form-mobile");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[var(--color-lma-warm-white)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--color-lma-warm-grey)] sticky top-0 z-40">
        <div className="container flex items-center justify-between py-3">
          <Link href="/">
            <img src={LOGO_URL} alt="Local Money Advisor" className="h-8 sm:h-10" />
          </Link>
          <nav className="hidden sm:flex items-center gap-6">
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">
              Pensions
            </span>
            <span className="text-[var(--color-lma-warm-grey)]">|</span>
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">
              Retirement
            </span>
            <span className="text-[var(--color-lma-warm-grey)]">|</span>
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">
              Wealth
            </span>
          </nav>
        </div>
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
      </header>

      {/* Hero */}
      <section className="relative h-[48vh] min-h-[340px] overflow-hidden">
        <img
          src={HERO_IMG}
          alt="Couple reviewing plans with a financial adviser"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="container">
            <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">
              Adviser Matching Service
            </p>
            <h1
              className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              What Financial Concern Is On Your Mind Right Now?
            </h1>
            <p className="text-white/80 text-base mt-3 max-w-2xl">
              Whether you're planning for retirement, reviewing pensions, managing savings and investments, or thinking about inheritance tax, we can help connect you with a suitable FCA-regulated adviser.
            </p>
          </div>
        </div>
      </section>

      {/* Above-the-fold concern question */}
      <section className="bg-white border-b border-[var(--color-lma-warm-grey)] py-8">
        <div className="container max-w-2xl">
          <p
            className="text-xl sm:text-2xl font-bold text-center mb-6 text-[var(--color-lma-charcoal)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            What worries you most?
          </p>
          <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-4">
            Select up to <strong>3</strong> that apply
            {selectedConcerns.length > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[var(--color-lma-red)] text-white text-xs font-bold">
                {selectedConcerns.length}
              </span>
            )}
          </p>
          <div className="space-y-3">
            {CONCERNS.map((concern) => {
              const isSelected = selectedConcerns.includes(concern);
              const isDisabled = !isSelected && selectedConcerns.length >= 3;
              return (
                <button
                  key={concern}
                  type="button"
                  onClick={() => toggleConcern(concern)}
                  disabled={isDisabled}
                  className={`w-full text-left px-5 py-3.5 border-2 rounded-sm text-sm font-medium transition-all flex items-center gap-3 ${
                    isSelected
                      ? "border-[var(--color-lma-red)] bg-red-50 text-[var(--color-lma-charcoal)]"
                      : isDisabled
                      ? "border-[var(--color-lma-warm-grey)] bg-gray-50 text-gray-400 cursor-not-allowed opacity-50"
                      : "border-[var(--color-lma-warm-grey)] bg-white text-[var(--color-lma-charcoal)] hover:border-[var(--color-lma-red)] hover:bg-red-50"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                      isSelected
                        ? "border-[var(--color-lma-red)] bg-[var(--color-lma-red)]"
                        : "border-[var(--color-lma-mid-grey)]"
                    }`}
                  >
                    {isSelected && (
                      <Check className="w-2.5 h-2.5 text-white" />
                    )}
                  </span>
                  {concern}
                </button>
              );
            })}
          </div>
          {selectedConcerns.length === 3 && (
            <p className="text-xs text-[var(--color-lma-mid-grey)] text-center mt-2 italic">
              Maximum of 3 selections reached. Deselect one to change your choices.
            </p>
          )}
          <button
            type="button"
            onClick={handleConcernContinue}
            disabled={selectedConcerns.length === 0}
            className={`w-full mt-6 py-4 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
              selectedConcerns.length > 0
                ? "bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue My Review <ChevronRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-[var(--color-lma-mid-grey)] text-center mt-3">
            No obligation · FCA-regulated advisers · Free initial review
          </p>
        </div>
      </section>

      {/* Reassurance Strip */}
      <div className="bg-[var(--color-lma-charcoal)] text-white py-3">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[
              "FCA-regulated advisers only",
              "No obligation to proceed",
              "Nationwide coverage",
              "Free initial review",
            ].map((label) => (
              <span key={label} className="flex items-center gap-1.5 text-white/80 text-xs">
                <Check className="w-3.5 h-3.5 text-green-400" /> {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="container py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-14">
          {/* Article Column */}
          <article>
            {/* Section 2 — Common Concerns */}
            <section className="mb-10">
              <h2
                className="text-2xl sm:text-3xl font-bold mb-4"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Are You Making The Most Of Your Money?
              </h2>
              <p className="text-base leading-relaxed mb-5 drop-cap">
                Many people have built up pensions, savings and investments over many years but have never had them professionally reviewed. Without a clear picture of where you stand, it can be difficult to know whether your money is working as hard as it could be — or whether there are steps you could take to improve your position.
              </p>
              <p className="text-base leading-relaxed mb-5">
                A regulated adviser may be able to help you:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {[
                  "Understand retirement options",
                  "Review existing pensions",
                  "Assess savings and investments",
                  "Reduce inheritance tax exposure",
                  "Improve long-term planning",
                  "Understand protection options",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-[var(--color-lma-red)] mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <a
                href="#adviser-form"
                className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm"
              >
                Continue My Review <ChevronRight className="w-4 h-4" />
              </a>
            </section>

            {/* Section 3 — Advice Areas */}
            <section className="mb-10">
              <h2
                className="text-2xl sm:text-3xl font-bold mb-6"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Areas We Can Help With
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ADVICE_AREAS.map((area, i) => (
                  <div
                    key={i}
                    className="bg-white border border-[var(--color-lma-warm-grey)] p-5 rounded-sm hover:border-[var(--color-lma-red)] transition-colors group"
                  >
                    <div className="text-[var(--color-lma-red)] mb-3 group-hover:scale-110 transition-transform">
                      {area.icon}
                    </div>
                    <h3
                      className="font-bold text-base mb-1"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {area.title}
                    </h3>
                    <p className="text-sm text-[var(--color-lma-mid-grey)]">{area.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[var(--color-lma-mid-grey)] mt-4 italic">
                Future areas: Equity Release, Long-Term Care Planning, Business Exit Planning, Pension Consolidation, Drawdown Reviews, At Retirement Options.
              </p>
            </section>

            {/* Section 4 — How It Works */}
            <section className="mb-10">
              <h2
                className="text-2xl sm:text-3xl font-bold mb-6"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                How It Works
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    step: "1",
                    icon: <Briefcase className="w-5 h-5" />,
                    title: "Complete the short enquiry form",
                    desc: "Tell us what you need help with. It takes around 2 minutes.",
                  },
                  {
                    step: "2",
                    icon: <Users className="w-5 h-5" />,
                    title: "We assess your requirements",
                    desc: "We review your enquiry to understand your situation.",
                  },
                  {
                    step: "3",
                    icon: <Star className="w-5 h-5" />,
                    title: "We introduce a suitable adviser",
                    desc: "We match you with a regulated adviser suited to your needs.",
                  },
                  {
                    step: "4",
                    icon: <Phone className="w-5 h-5" />,
                    title: "The adviser contacts you directly",
                    desc: "The adviser will be in touch to discuss your requirements.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white border border-[var(--color-lma-warm-grey)] p-5 rounded-sm flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-[var(--color-lma-red)] text-white flex items-center justify-center font-bold text-base flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                      <p className="text-sm text-[var(--color-lma-mid-grey)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href="#adviser-form"
                  className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-6 rounded-sm transition-colors text-sm"
                >
                  Continue My Review <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </section>

            {/* Why Use LMA */}
            <section className="mb-10">
              <div className="bg-[var(--color-lma-charcoal)] text-white rounded-sm p-7">
                <h2
                  className="text-xl sm:text-2xl font-bold mb-3 text-white"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Why Use Local Money Advisor?
                </h2>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  Local Money Advisor is an introducer service. We do not provide regulated financial advice. Our role is to assess your enquiry and introduce you to a suitable FCA-regulated adviser who can help.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    "FCA-regulated advisers only",
                    "No obligation to proceed",
                    "Nationwide coverage",
                    "Free initial review",
                    "Suitable for pensions, savings and investments",
                    "Inheritance tax and retirement planning",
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
              <h2
                className="text-2xl sm:text-3xl font-bold mb-6"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Frequently Asked Questions
              </h2>
              <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm px-5">
                {[
                  {
                    q: "Does Local Money Advisor provide financial advice?",
                    a: "No. Local Money Advisor acts as an introducer service only. We do not provide regulated financial advice. Any advice is provided by the FCA-regulated adviser we introduce you to.",
                  },
                  {
                    q: "Is the initial review really free?",
                    a: "Yes. The initial review with the adviser is free and there is no obligation to proceed with any recommendations.",
                  },
                  {
                    q: "Who are the advisers?",
                    a: "All advisers we introduce are FCA-regulated. They are qualified to provide advice on pensions, investments, retirement planning and related areas.",
                  },
                  {
                    q: "What if I have multiple areas I need help with?",
                    a: "You can select multiple areas in the enquiry form. We will use this to match you with an adviser who can assist across all your areas of interest.",
                  },
                  {
                    q: "What happens to my information?",
                    a: "Your details are used to assess your enquiry and introduce you to a suitable adviser. Please see our privacy policy for full details.",
                  },
                  {
                    q: "Is this suitable for smaller amounts?",
                    a: "We accept enquiries across a range of asset levels. The adviser will be able to confirm whether they can assist based on your specific situation.",
                  },
                ].map((faq, i) => (
                  <FaqItem key={i} q={faq.q} a={faq.a} />
                ))}
              </div>
            </section>

            {/* Final CTA */}
            <div className="text-center">
              <a
                href="#adviser-form"
                className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-4 px-10 rounded-sm transition-colors text-base"
              >
                Continue My Review <ChevronRight className="w-5 h-5" />
              </a>
              <p className="text-xs text-[var(--color-lma-mid-grey)] mt-3">
                Free initial review. No obligation. FCA-regulated advisers.
              </p>
            </div>

            {/* Cross-links */}
            <div className="mt-8 text-center border-t border-[var(--color-lma-warm-grey)] pt-6 space-y-2">
              <p className="text-sm text-[var(--color-lma-mid-grey)]">Also looking for estate planning help?</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors"
                >
                  Asset Protection Trusts <ChevronRight className="w-3 h-3" />
                </Link>
                <Link
                  href="/lasting-power-of-attorney-guide"
                  className="inline-flex items-center gap-1 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors"
                >
                  Lasting Power of Attorney <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </article>

          {/* Sticky Sidebar Form */}
          <aside className="hidden lg:block">
            <div className="sticky top-20" id="adviser-form">
              <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm">
                <h3
                  className="text-xl font-bold text-center mb-1"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Continue Your Review
                </h3>
                <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-1">
                  It only takes around 2 minutes.
                </p>
                <p className="text-xs text-center text-[var(--color-lma-mid-grey)] mb-5">
                  We'll match you with a suitable FCA-regulated adviser for a free, no-obligation initial review.
                </p>
                <AdviserForm selectedConcerns={selectedConcerns} concernToInterest={CONCERN_TO_INTEREST} />
              </div>
              <div className="mt-4 bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-[var(--color-lma-red)]" />
                  <span className="text-xs font-bold text-[var(--color-lma-charcoal)]">FCA-regulated advisers</span>
                </div>
                <p className="text-xs text-[var(--color-lma-mid-grey)] leading-relaxed">
                  All advisers introduced by Local Money Advisor are regulated by the Financial Conduct Authority.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Mobile Form */}
        <div className="lg:hidden mt-10" id="adviser-form-mobile">
          <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm">
            <h3
              className="text-xl font-bold text-center mb-1"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Continue Your Review
            </h3>
            <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-1">
              It only takes around 2 minutes.
            </p>
            <p className="text-xs text-center text-[var(--color-lma-mid-grey)] mb-5">
              We'll match you with a suitable FCA-regulated adviser for a free, no-obligation initial review.
            </p>
<AdviserForm selectedConcerns={selectedConcerns} concernToInterest={CONCERN_TO_INTEREST} />
            </div>
          </div>
        </div>

      {/* Footer */}
      <footer className="bg-[var(--color-lma-charcoal)] text-white/60">
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
        <div className="container py-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <img
              src={LOGO_URL}
              alt="Local Money Advisor"
              className="h-7 brightness-0 invert opacity-60"
            />
            <p className="text-xs text-center">
              &copy; 2026 Local Money Advisor. All rights reserved.
            </p>
          </div>
          <p className="text-xs leading-relaxed text-white/50 border-t border-white/10 pt-4">
            Local Money Advisor acts as an introducer service and does not provide regulated financial advice. Financial advice is provided only by FCA-regulated advisers. Investments can fall as well as rise in value and you may receive back less than you invest. Tax treatment depends on individual circumstances and may change in the future.
          </p>
        </div>
      </footer>
    </div>
  );
}
