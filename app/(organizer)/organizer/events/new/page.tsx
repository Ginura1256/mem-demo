import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { EventCreationForm } from "@/components/organizer/EventCreationForm";

export default function NewEventPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-6 sm:py-10 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="hero-glow" />

      <main className="max-w-4xl mx-auto space-y-8 relative z-10">
        <Link
          href="/organizer/dashboard"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200 shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>

        <div className="border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Multi-Tenant Event Publishing
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-[family-name:var(--font-outfit)]">
            Create New Enterprise Event
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 font-light">
            Configure event seasonality, dates, live stream room endpoints, and multi-tier pricing in LKR.
          </p>
        </div>

        <EventCreationForm />
      </main>
    </div>
  );
}
