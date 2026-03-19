/*
 * AdvertorialPage — "The Broadsheet" editorial advertorial
 * Design: Merriweather serif headlines, Source Sans 3 body,
 *         warm off-white bg, charcoal text, LMA red accents.
 *         Asymmetric 65/35 grid with sticky sidebar form.
 */
import { useEffect, useState, useRef } from "react";
import { Link } from "wouter";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import { Shield, Home, Users, Clock, ChevronRight, AlertTriangle } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/hero-advertorial-f5aTYkdgArLxmhDgkFjQ8K.webp";
const FAMILY_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/family-protection-CMT77eEzwqhmvJNGiSn7Mi.webp";
const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/LMAlogo_20b071a3.png";

export default function AdvertorialPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const articleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return;
      const { top, height } = articleRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.min(
        Math.max((-top) / (height - windowHeight), 0),
        1
      );
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-lma-warm-white)]">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-0.5 z-50 bg-[var(--color-lma-warm-grey)]">
        <div
          className="h-full bg-[var(--color-lma-red)] transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Header */}
      <header className="bg-white border-b border-[var(--color-lma-warm-grey)] sticky top-0 z-40">
        <div className="container flex items-center justify-between py-3">
          <img src={LOGO_URL} alt="Local Money Advisor" className="h-8 sm:h-10" />
          <nav className="hidden sm:flex items-center gap-6">
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">
              Estate Planning
            </span>
            <span className="text-[var(--color-lma-warm-grey)]">|</span>
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">
              Asset Protection
            </span>
            <span className="text-[var(--color-lma-warm-grey)]">|</span>
            <span className="text-sm font-semibold text-[var(--color-lma-mid-grey)] uppercase tracking-wider">
              Family Trusts
            </span>
          </nav>
        </div>
        {/* Red rule — broadsheet accent */}
        <div className="h-[2px] bg-[var(--color-lma-red)]" />
      </header>

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <img
          src={HERO_IMG}
          alt="English countryside village"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="container">
            <p className="text-white/80 text-sm font-semibold uppercase tracking-widest mb-3">
              Investigation
            </p>
            <h1
              className="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight max-w-3xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              The 2026 Inheritance Crisis: Why UK Homeowners Are Acting Now to Shield Their Legacy
            </h1>
            <p className="text-white/70 text-sm mt-4">
              By <strong className="text-white/90">Local Money Advisor Team</strong> &middot; Updated March 19, 2026 &middot; 6 min read
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div ref={articleRef} className="container py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-14">
          {/* Article Column */}
          <article className="max-w-none">
            {/* Opening paragraph with drop-cap */}
            <p className="drop-cap text-lg leading-relaxed text-[var(--color-lma-charcoal)] mb-6">
              Imagine dedicating your entire life to building a legacy, only to see it diminished or lost due to unforeseen circumstances. For many Britons, the thought of leaving behind a secure future for their loved ones is a top priority. However, with rising care costs, complex inheritance laws, and hefty probate fees, ensuring that your hard-earned assets are preserved can be challenging. The good news? Thousands of savvy UK homeowners are now taking proactive steps to protect what matters most.
            </p>

            {/* Statistics Section */}
            <h2
              className="text-2xl sm:text-3xl font-bold mt-10 mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Sobering Statistics: The Risks to Your Family's Inheritance
            </h2>
            <p className="text-base leading-relaxed mb-6">
              The landscape of estate planning in the UK is fraught with potential pitfalls that can significantly erode your family's inheritance. Consider these critical figures:
            </p>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
              {[
                {
                  icon: <AlertTriangle className="w-5 h-5" />,
                  stat: "1–5%",
                  label: "of estate value lost to probate fees",
                },
                {
                  icon: <Users className="w-5 h-5" />,
                  stat: "1 in 5",
                  label: "estates face inheritance disputes",
                },
                {
                  icon: <Home className="w-5 h-5" />,
                  stat: "£40,000+",
                  label: "average annual residential care cost",
                },
                {
                  icon: <Clock className="w-5 h-5" />,
                  stat: "280+ days",
                  label: "current average probate wait time",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white border border-[var(--color-lma-warm-grey)] p-5 rounded-sm"
                >
                  <div className="flex items-center gap-3 mb-2 text-[var(--color-lma-red)]">
                    {item.icon}
                    <span
                      className="text-2xl font-bold text-[var(--color-lma-charcoal)]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {item.stat}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-lma-mid-grey)]">{item.label}</p>
                </div>
              ))}
            </div>

            <p className="text-base leading-relaxed mb-6">
              These figures highlight a stark reality: relying solely on a Will may no longer be enough to truly protect your legacy. This is where a <strong>Family Asset Protection Trust (FAPT)</strong> comes into play.
            </p>

            {/* FAPT Explanation */}
            <h2
              className="text-2xl sm:text-3xl font-bold mt-10 mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              What Is a Family Asset Protection Trust?
            </h2>
            <p className="text-base leading-relaxed mb-6">
              A Family Asset Protection Trust is a robust legal framework that allows you to place your assets — typically your home — under protective ownership while maintaining full control and benefit during your lifetime. The trust structure ensures that your assets are managed according to your wishes both now and in the future, providing continuity of protection across generations.
            </p>
            <p className="text-base leading-relaxed mb-6">
              <strong>Local Money Advisor</strong> acts as your trusted guide through this complex process. We connect you with specialist legal providers who can set up your FAPT efficiently and affordably. Our role is to simplify the journey, ensuring you receive expert advice tailored to your unique family situation, often at <strong>up to 50% less</strong> than typical high-street solicitor costs.
            </p>

            {/* Image break */}
            <div className="my-10 rounded-sm overflow-hidden">
              <img
                src={FAMILY_IMG}
                alt="A beautiful English family home"
                className="w-full h-auto"
              />
              <p className="text-xs text-[var(--color-lma-mid-grey)] mt-2 italic">
                For many families, their home is their most valuable asset — and the one most at risk.
              </p>
            </div>

            {/* Case Studies */}
            <h2
              className="text-2xl sm:text-3xl font-bold mt-10 mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Real-World Scenarios: The Cost of Inaction vs. The Power of a Trust
            </h2>
            <p className="text-base leading-relaxed mb-6">
              To illustrate the profound impact of proactive planning, consider these two contrasting scenarios:
            </p>

            {/* Pull-quote: Susan */}
            <blockquote className="border-l-4 border-[var(--color-lma-red)] bg-white pl-6 pr-4 py-5 my-8 rounded-r-sm">
              <h3
                className="text-lg font-bold mb-2"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                The Case of Susan: The Cost of Inaction
              </h3>
              <p className="text-base leading-relaxed italic text-[var(--color-lma-mid-grey)]">
                Susan, a devoted mother, left her £800,000 estate directly to her son through a traditional Will. Tragically, her son later divorced, and half of his inheritance was claimed by his ex-wife in the settlement. This unforeseen event significantly reduced the family's wealth, leaving Susan's grandchildren with far less than she had intended. A Family Asset Protection Trust could have safeguarded that inheritance from being divided in such circumstances.
              </p>
            </blockquote>

            {/* Pull-quote: Steven */}
            <blockquote className="border-l-4 border-[var(--color-lma-red)] bg-white pl-6 pr-4 py-5 my-8 rounded-r-sm">
              <h3
                className="text-lg font-bold mb-2"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                The Case of Steven: The Power of Protection
              </h3>
              <p className="text-base leading-relaxed italic text-[var(--color-lma-mid-grey)]">
                Contrast this with Steven, who had wisely established a Family Asset Protection Trust through Local Money Advisor. After Steven passed away, his daughter faced severe financial difficulties when her business failed. However, because her inheritance was held within the Trust, creditors were unable to seize those assets to cover her debts. The Trust effectively shielded her inheritance, ensuring it remained secure and available for her future, just as Steven had wished.
              </p>
            </blockquote>

            {/* Benefits */}
            <h2
              className="text-2xl sm:text-3xl font-bold mt-10 mb-6"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Why Thousands of Britons Are Choosing Local Money Advisor
            </h2>
            <div className="space-y-4 my-6">
              {[
                {
                  icon: <Shield className="w-5 h-5 text-[var(--color-lma-red)]" />,
                  title: "Maintain Complete Control",
                  desc: "As settlor and trustee, you retain full decision-making authority over your property. The trust operates as a protective framework in the background.",
                },
                {
                  icon: <Clock className="w-5 h-5 text-[var(--color-lma-red)]" />,
                  title: "125-Year Legacy Protection",
                  desc: "A FAPT can protect your family's inheritance for up to 125 years, ensuring your wishes are honoured across multiple generations.",
                },
                {
                  icon: <Users className="w-5 h-5 text-[var(--color-lma-red)]" />,
                  title: "Safeguard Against Life's Uncertainties",
                  desc: "Protect your loved ones' inheritance from unforeseen events such as divorce, bankruptcy, or the escalating costs of long-term care.",
                },
                {
                  icon: <Home className="w-5 h-5 text-[var(--color-lma-red)]" />,
                  title: "Streamlined Inheritance",
                  desc: "Assets held in a Trust are not considered part of your estate for probate purposes, significantly reducing delays and administrative burdens.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 bg-white border border-[var(--color-lma-warm-grey)] p-5 rounded-sm"
                >
                  <div className="mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-base mb-1">{item.title}</h4>
                    <p className="text-sm text-[var(--color-lma-mid-grey)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Inline CTA */}
            <div className="bg-[var(--color-lma-charcoal)] text-white rounded-sm p-8 my-10 text-center">
              <h3
                className="text-xl sm:text-2xl font-bold mb-3 text-white"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Ready to Protect Your Family's Future?
              </h3>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                Download our comprehensive Family Protection Framework guide to discover how a FAPT can secure your home and give you lasting peace of mind.
              </p>
              <a
                href="#lead-form"
                className="inline-flex items-center gap-2 bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white font-semibold py-3 px-8 rounded-sm transition-colors duration-200"
              >
                Get Your Free Guide <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Already have a quote in mind? */}
            <div className="text-center mt-8 mb-4">
              <p className="text-sm text-[var(--color-lma-mid-grey)] mb-2">
                Already know you need a trust?
              </p>
              <Link
                href="/trust-quote"
                className="inline-flex items-center gap-1 text-[var(--color-lma-red)] hover:text-[var(--color-lma-red-hover)] font-semibold text-sm transition-colors"
              >
                Request a Free Quote Instead <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </article>

          {/* Sidebar — Sticky Form */}
          <aside className="hidden lg:block">
            <div className="sticky top-20" id="lead-form">
              <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm">
                <h3
                  className="text-xl font-bold text-center mb-1"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Get Your Free Guide
                </h3>
                <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-6">
                  Discover how to protect your family's legacy.
                </p>
                <LeadCaptureForm />
              </div>

              {/* Social proof */}
              <div className="mt-4 bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-4">
                <p className="text-sm italic text-[var(--color-lma-mid-grey)] leading-relaxed">
                  "This guide gave us the clarity we needed to make the right decision for our family."
                </p>
                <p className="text-xs font-semibold text-[var(--color-lma-charcoal)] mt-2">
                  — Margaret T., Homeowner
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Mobile Form (visible on small screens) */}
        <div className="lg:hidden mt-10" id="lead-form-mobile">
          <div className="bg-white border border-[var(--color-lma-warm-grey)] rounded-sm p-6 shadow-sm">
            <h3
              className="text-xl font-bold text-center mb-1"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Get Your Free Guide
            </h3>
            <p className="text-sm text-[var(--color-lma-mid-grey)] text-center mb-6">
              Discover how to protect your family's legacy.
            </p>
            <LeadCaptureForm />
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
