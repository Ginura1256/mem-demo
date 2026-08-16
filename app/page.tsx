import Link from "next/link";
import {
  Zap,
  Ticket,
  Video,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Globe,
  Calendar,
  Layers,
  Users,
  QrCode,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 overflow-hidden relative">
      {/* Background Ambient Emerald Glow */}
      <div className="hero-glow" />

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto z-10">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-sm animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
            <span>Sri Lanka's Enterprise SaaS Event Platform</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight font-[family-name:var(--font-outfit)] text-slate-900">
            Powering Next-Gen <br className="hidden sm:block" />
            <span className="gradient-text">Enterprise Events in LKR</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
            The all-in-one year-round event management platform. Built with WebRTC live video streaming, multi-tier ticketing, attendee check-in management, and LKR currency settlement.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/organizer/events/new"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 glow-emerald transition-all"
            >
              Create New Event <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              View LKR Pricing
            </Link>
          </div>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-emerald-300 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Multi-Tier Ticket Inventory</h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Create early bird passes, VIP packages, and general admission tickets with automated capacity limits and real-time revenue projection in LKR.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-emerald-300 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform">
              <Video className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">4K WebRTC Virtual Rooms</h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Broadcast high-definition virtual streams and hybrid keynote presentations directly to attendees with zero lag and interactive stage controls.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl space-y-4 hover:border-emerald-300 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-2xl bg-green-100 border border-green-200 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
              <QrCode className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Smart Check-Ins & QR Passes</h3>
            <p className="text-sm text-slate-600 font-light leading-relaxed">
              Seamless event entry with instant encrypted QR ticket scanning, automated check-in verification, and real-time attendance tracking for organizers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
