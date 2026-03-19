/*
 * LeadCaptureForm — Multi-step form for guide download
 * Design: Broadsheet editorial — clean, restrained, serif accents
 * Steps: 1) Email → 2) Name → 3) Phone → Success
 */
import { useState, useCallback } from "react";
import { Check, ChevronRight, ArrowLeft, Loader2, Download } from "lucide-react";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
}

const GUIDE_PDF_URL = "https://145421203.fs1.hubspotusercontent-eu1.net/hubfs/145421203/FamilyProtectionFramework.pdf";

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email);
}

function validateUKPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-\(\)]/g, "");
  // UK mobile: 07xxx or +447xxx (10-11 digits after 0 or +44)
  // UK landline: 01xxx, 02xxx, 03xxx
  const ukMobile = /^(?:0|\+44)7\d{9}$/;
  const ukLandline = /^(?:0|\+44)[123]\d{8,9}$/;
  return ukMobile.test(cleaned) || ukLandline.test(cleaned);
}

export default function LeadCaptureForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const updateField = useCallback(
    (field: keyof FormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (field === "phone") setPhoneError("");
    },
    []
  );

  const canProceedStep1 = validateEmail(formData.email);
  const canProceedStep2 =
    formData.firstName.trim().length > 0 && formData.lastName.trim().length > 0;
  const canSubmit = validateUKPhone(formData.phone);

  const handleSubmit = async () => {
    if (!canSubmit) {
      setPhoneError("Please enter a valid UK phone number.");
      return;
    }
    setSubmitting(true);
    // Simulate form submission (replace with actual CRM endpoint)
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  const stepIndicator = (
    <div className="flex items-center justify-center gap-2 mb-6">
      {[1, 2, 3].map((s) => (
        <div key={s} className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              s < step || submitted
                ? "bg-[var(--color-lma-red)] text-white"
                : s === step
                ? "bg-[var(--color-lma-charcoal)] text-white"
                : "bg-[var(--color-lma-warm-grey)] text-[var(--color-lma-mid-grey)]"
            }`}
          >
            {s < step || submitted ? <Check className="w-4 h-4" /> : s}
          </div>
          {s < 3 && (
            <div
              className={`w-8 h-0.5 transition-all duration-300 ${
                s < step ? "bg-[var(--color-lma-red)]" : "bg-[var(--color-lma-warm-grey)]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <div className="text-center">
        {stepIndicator}
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-serif)" }}>
          Your Guide Is Ready
        </h3>
        <p className="text-[var(--color-lma-mid-grey)] mb-6 text-sm">
          We have also sent a copy to {formData.email}. A member of our team will be in touch shortly to discuss your specific needs.
        </p>
        <a
          href={GUIDE_PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-6 rounded transition-colors duration-200"
        >
          <Download className="w-4 h-4" />
          Download Your Free Guide
        </a>
      </div>
    );
  }

  return (
    <div>
      {stepIndicator}

      {/* Step 1: Email */}
      {step === 1 && (
        <div className="animate-in fade-in duration-300">
          <label className="block text-sm font-semibold mb-2 text-[var(--color-lma-charcoal)]">
            Email Address
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="your@email.com"
            className="w-full px-4 py-3 border-2 border-[var(--color-lma-warm-grey)] rounded-sm text-base focus:outline-none focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)] transition-all bg-white"
            onKeyDown={(e) => e.key === "Enter" && canProceedStep1 && setStep(2)}
          />
          <button
            onClick={() => setStep(2)}
            disabled={!canProceedStep1}
            className={`w-full mt-4 py-3 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
              canProceedStep1
                ? "bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue <ChevronRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-[var(--color-lma-mid-grey)] mt-3 text-center">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      )}

      {/* Step 2: Name */}
      {step === 2 && (
        <div className="animate-in fade-in duration-300">
          <label className="block text-sm font-semibold mb-2 text-[var(--color-lma-charcoal)]">
            First Name
          </label>
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => updateField("firstName", e.target.value)}
            placeholder="John"
            className="w-full px-4 py-3 border-2 border-[var(--color-lma-warm-grey)] rounded-sm text-base focus:outline-none focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)] transition-all bg-white mb-4"
          />
          <label className="block text-sm font-semibold mb-2 text-[var(--color-lma-charcoal)]">
            Last Name
          </label>
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => updateField("lastName", e.target.value)}
            placeholder="Smith"
            className="w-full px-4 py-3 border-2 border-[var(--color-lma-warm-grey)] rounded-sm text-base focus:outline-none focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)] transition-all bg-white"
            onKeyDown={(e) => e.key === "Enter" && canProceedStep2 && setStep(3)}
          />
          <button
            onClick={() => setStep(3)}
            disabled={!canProceedStep2}
            className={`w-full mt-4 py-3 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
              canProceedStep2
                ? "bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Continue <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setStep(1)}
            className="w-full mt-2 py-2 text-sm text-[var(--color-lma-mid-grey)] hover:text-[var(--color-lma-charcoal)] flex items-center justify-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
        </div>
      )}

      {/* Step 3: Phone */}
      {step === 3 && (
        <div className="animate-in fade-in duration-300">
          <label className="block text-sm font-semibold mb-1 text-[var(--color-lma-charcoal)]">
            Phone Number
          </label>
          <p className="text-xs text-[var(--color-lma-mid-grey)] mb-2">
            Any UK format — we'll convert it automatically.
          </p>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="07700 900123 or +44 7700 900123"
            className={`w-full px-4 py-3 border-2 rounded-sm text-base focus:outline-none transition-all bg-white ${
              phoneError
                ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                : "border-[var(--color-lma-warm-grey)] focus:border-[var(--color-lma-red)] focus:ring-1 focus:ring-[var(--color-lma-red)]"
            }`}
            onKeyDown={(e) => e.key === "Enter" && canSubmit && handleSubmit()}
          />
          {phoneError && (
            <p className="text-xs text-red-500 mt-1">{phoneError}</p>
          )}
          <p className="text-xs text-[var(--color-lma-mid-grey)] mt-2">
            We'll use this to contact you about your guide and discuss your specific needs.
          </p>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className={`w-full mt-4 py-3 px-6 font-semibold rounded-sm flex items-center justify-center gap-2 transition-all text-base ${
              canSubmit && !submitting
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
                Get My Free Guide <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
          <button
            onClick={() => setStep(2)}
            className="w-full mt-2 py-2 text-sm text-[var(--color-lma-mid-grey)] hover:text-[var(--color-lma-charcoal)] flex items-center justify-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" /> Back
          </button>
        </div>
      )}
    </div>
  );
}
