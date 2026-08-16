import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { EventCreationForm } from "@/components/organizer/EventCreationForm";

export default function NewEventPage() {
  return (
    <div className="min-h-screen bg-[#07090e] text-gray-100 py-10 px-6 relative overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="hero-glow" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <main className="max-w-4xl mx-auto space-y-8 relative z-10">
        <Link
          href="/organizer/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors bg-indigo-950/40 px-3.5 py-1.5 rounded-full border border-indigo-500/20"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>

        <div className="border-b border-gray-800/80 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Multi-Tenant Event Publishing
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Create New Enterprise Event</h1>
          <p className="text-gray-400 text-xs sm:text-sm mt-1 font-light">
            Configure event seasonality, dates, live stream room endpoints, and multi-tier pricing in LKR.
          </p>
        </div>

        <EventCreationForm />
      </main>
    </div>
  );
}
