import Link from "next/link";
import { Check, Sparkles, Zap, ShieldCheck, ArrowRight, HelpCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-10 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="hero-glow" />

      <main className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Transparent LKR Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-[family-name:var(--font-outfit)]">
            Flexible Plans Built for Every Event Scale
          </h1>
          <p className="text-slate-600 text-sm sm:text-base font-light leading-relaxed">
            All prices in Sri Lankan Rupees (LKR). Host year-round event series, manage multi-tier ticket passes, and broadcast 4K WebRTC live streams.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Plan 1: Starter */}
          <div className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-8 shadow-xl flex flex-col justify-between bg-white">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-slate-100 text-slate-700 border border-slate-200">
                Starter Community
              </span>
              <h3 className="text-2xl font-black text-slate-900">Free Tier</h3>
              <p className="text-xs text-slate-500 font-light">Ideal for single meetup organizers and small workshops.</p>

              <div className="pt-2">
                <span className="text-4xl font-black text-slate-900">LKR 0</span>
                <span className="text-xs text-slate-500 font-medium"> / month</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 1 Published Event per year
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Up to 100 Attendees
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Standard QR Code Check-in
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 2.5% Ticket Processing Fee
                </li>
              </ul>
            </div>

            <Link
              href="/signup"
              className="w-full py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs text-center transition-all shadow-sm"
            >
              Get Started Free
            </Link>
          </div>

          {/* Plan 2: Professional (Featured) */}
          <div className="glass-panel p-8 rounded-3xl border-2 border-emerald-500 space-y-8 shadow-2xl flex flex-col justify-between bg-white relative glow-emerald">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
              Most Popular Choice
            </div>

            <div className="space-y-4 pt-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                Professional Organizer
              </span>
              <h3 className="text-2xl font-black text-slate-900">Growth Series</h3>
              <p className="text-xs text-slate-500 font-light">For growing event series, annual summits, and hybrid conferences.</p>

              <div className="pt-2">
                <span className="text-4xl font-black text-slate-900">{formatCurrency(18500 * 100)}</span>
                <span className="text-xs text-slate-500 font-medium"> / month</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-700">
                <li className="flex items-center gap-2.5 font-semibold text-slate-900">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Unlimited Event Series
                </li>
                <li className="flex items-center gap-2.5 font-semibold text-slate-900">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Up to 2,500 Attendees per event
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 4K WebRTC Live Video Streaming
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Multi-Tier Pricing & Discount Coupons
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 1.0% Ticket Processing Fee
                </li>
              </ul>
            </div>

            <Link
              href="/signup"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs text-center transition-all shadow-lg shadow-emerald-600/25 glow-emerald"
            >
              Start 14-Day Free Trial
            </Link>
          </div>

          {/* Plan 3: Enterprise */}
          <div className="glass-panel p-8 rounded-3xl border border-slate-200 space-y-8 shadow-xl flex flex-col justify-between bg-white">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-teal-100 text-teal-800 border border-teal-300">
                Enterprise Platform
              </span>
              <h3 className="text-2xl font-black text-slate-900">Custom Enterprise</h3>
              <p className="text-xs text-slate-500 font-light">Custom SLA, dedicated cloud database cluster, and white-label branding.</p>

              <div className="pt-2">
                <span className="text-4xl font-black text-slate-900">{formatCurrency(65000 * 100)}</span>
                <span className="text-xs text-slate-500 font-medium"> / month</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-700">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Unlimited Attendees & Streams
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> Dedicated Cloud Database Instance
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 0% Platform Ticket Fee
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" /> 24/7 Dedicated Account Manager
                </li>
              </ul>
            </div>

            <Link
              href="/contact"
              className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs text-center transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              Contact Sales <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Enterprise FAQ Footer */}
        <div className="glass-panel p-8 rounded-3xl border border-slate-200 bg-white text-center space-y-3 max-w-3xl mx-auto shadow-md">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
            <HelpCircle className="w-4 h-4 text-emerald-600" /> Have Questions About Sri Lanka Rupee (LKR) Billing?
          </div>
          <p className="text-xs text-slate-600 font-light">
            All credit card and bank transfer payments are processed directly via local Sri Lankan payment gateways. Contact our sales team for custom invoicing in LKR.
          </p>
        </div>
      </main>
    </div>
  );
}
