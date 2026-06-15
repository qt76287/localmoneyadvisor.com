/**
 * LandingPage — Basic menu landing page for Local Money Advisor
 * Slug: /
 * Purpose: General entry point with links to key services
 * Future: Will be replaced with a purpose-built homepage
 */
import { Link } from "wouter";
import { ArrowRight, Shield, FileText, Heart, Users } from "lucide-react";

const LOGO_URL =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/LMAlogo_20b071a3.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="container py-4 flex items-center justify-between">
          <img src={LOGO_URL} alt="Local Money Advisor" className="h-8" />
          <nav className="hidden sm:flex gap-8 text-sm font-medium">
            <Link href="/trust-protection" className="text-gray-600 hover:text-[var(--color-lma-red)] transition-colors">
              Asset Protection
            </Link>
            <Link href="/lasting-power-of-attorney-guide" className="text-gray-600 hover:text-[var(--color-lma-red)] transition-colors">
              LPA Guide
            </Link>
            <Link href="/free-adviser-review" className="text-gray-600 hover:text-[var(--color-lma-red)] transition-colors">
              Health Check
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative text-white py-20 bg-cover bg-center" style={{
        backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663408989005/WWUR4vR7rSYULcVfgTMAQJ/lma-homepage-hero-TW5UBYD8jvBAgWurmyDd62.webp)',
      }}>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="container text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            Protect Your Family's Future
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Expert guidance on asset protection, lasting power of attorney, and financial planning for UK families.
          </p>
          <Link href="/free-adviser-review" className="inline-block">
            <button className="bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white px-8 py-3 rounded-sm font-semibold transition-colors flex items-center gap-2">
              Start Your Health Check
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-[var(--color-lma-charcoal)]">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Asset Protection */}
            <Link href="/trust-protection">
              <div className="p-8 border-2 border-gray-200 rounded-lg hover:border-[var(--color-lma-red)] transition-all cursor-pointer group">
                <Shield className="w-12 h-12 text-[var(--color-lma-red)] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-[var(--color-lma-charcoal)] mb-3">
                  Asset Protection
                </h3>
                <p className="text-gray-600 mb-4">
                  Protect your family's wealth with trusts and asset protection strategies.
                </p>
                <div className="flex items-center gap-2 text-[var(--color-lma-red)] font-semibold">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* LPA Guide */}
            <Link href="/lasting-power-of-attorney-guide">
              <div className="p-8 border-2 border-gray-200 rounded-lg hover:border-[var(--color-lma-red)] transition-all cursor-pointer group">
                <FileText className="w-12 h-12 text-[var(--color-lma-red)] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-[var(--color-lma-charcoal)] mb-3">
                  Lasting Power of Attorney
                </h3>
                <p className="text-gray-600 mb-4">
                  Understand LPAs and ensure your wishes are respected if you can't make decisions.
                </p>
                <div className="flex items-center gap-2 text-[var(--color-lma-red)] font-semibold">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Financial Health Check */}
            <Link href="/free-adviser-review">
              <div className="p-8 border-2 border-gray-200 rounded-lg hover:border-[var(--color-lma-red)] transition-all cursor-pointer group">
                <Heart className="w-12 h-12 text-[var(--color-lma-red)] mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-[var(--color-lma-charcoal)] mb-3">
                  Financial Health Check
                </h3>
                <p className="text-gray-600 mb-4">
                  Get a free assessment of your financial situation and receive personalized recommendations.
                </p>
                <div className="flex items-center gap-2 text-[var(--color-lma-red)] font-semibold">
                  Start Now <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12 text-[var(--color-lma-charcoal)]">
            Why Choose Local Money Advisor?
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="flex gap-4">
              <Users className="w-6 h-6 text-[var(--color-lma-red)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[var(--color-lma-charcoal)] mb-2">
                  Expert Network
                </h3>
                <p className="text-gray-600 text-sm">
                  Access to FCA-regulated financial advisers and specialist professionals.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Shield className="w-6 h-6 text-[var(--color-lma-red)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[var(--color-lma-charcoal)] mb-2">
                  Trusted Guidance
                </h3>
                <p className="text-gray-600 text-sm">
                  Impartial advice tailored to your specific circumstances and goals.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Heart className="w-6 h-6 text-[var(--color-lma-red)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[var(--color-lma-charcoal)] mb-2">
                  Family Focused
                </h3>
                <p className="text-gray-600 text-sm">
                  We help you protect what matters most — your family and legacy.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <FileText className="w-6 h-6 text-[var(--color-lma-red)] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-[var(--color-lma-charcoal)] mb-2">
                  Clear Information
                </h3>
                <p className="text-gray-600 text-sm">
                  Complex topics explained in plain English, not jargon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[var(--color-lma-charcoal)] text-white py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Protect Your Family's Future?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Start with our free financial health check. No obligation, just expert guidance.
          </p>
          <Link href="/free-adviser-review">
            <button className="bg-[var(--color-lma-red)] hover:bg-[var(--color-lma-red-hover)] text-white px-8 py-3 rounded-sm font-semibold transition-colors flex items-center gap-2 mx-auto">
              Get Started Today
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container text-center text-sm">
          <p className="mb-4">
            © 2026 Local Money Advisor. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Local Money Advisor acts as an introducer service and does not provide regulated financial advice. 
            Financial advice is provided only by FCA-regulated advisers.
          </p>
        </div>
      </footer>
    </div>
  );
}
