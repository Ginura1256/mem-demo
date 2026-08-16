import Link from "next/link";
import { Plus, Ticket, Users, Calendar, Sparkles, Video, ShieldCheck } from "lucide-react";
import { RegistrationDataTable } from "@/components/organizer/RegistrationDataTable";

export default function OrganizerDashboardPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-6 sm:py-10 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="hero-glow" />

      <main className="max-w-7xl mx-auto space-y-8 relative z-10">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> ADMIN ACCESS ONLY
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                RBAC RESTRICTED
              </span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Organizer Admin Dashboard</h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 font-light">
              Restricted portal for enterprise admins to manage event operations, ticket registrations, and check-in ledgers.
            </p>
          </div>

          <Link
            href="/organizer/events/new"
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:opacity-95 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/25 flex items-center gap-2 self-start md:self-auto glow-emerald transition-all"
          >
            <Plus className="w-4 h-4" /> Create New Event
          </Link>
        </div>

        {/* Operational KPI Cards (Admin Privileged Access) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider">Total Hosted Events</span>
              <Calendar className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-black text-slate-900">3 Events</p>
            <p className="text-xs text-emerald-700 mt-2 font-semibold">2 Published • 1 Draft</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider">Total Tickets Sold</span>
              <Ticket className="w-5 h-5 text-teal-600" />
            </div>
            <p className="text-3xl font-black text-slate-900">1,420</p>
            <p className="text-xs text-slate-600 mt-2 font-semibold">85% of total capacity</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider">Active Attendees</span>
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-black text-slate-900">1,180</p>
            <p className="text-xs text-emerald-700 mt-2 font-semibold">QR Checked-In</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider">Active Live Streams</span>
              <Video className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-black text-slate-900">1 Stream</p>
            <p className="text-xs text-emerald-600 mt-2 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> WebRTC 4K Active
            </p>
          </div>
        </div>

        {/* Registration Data Table */}
        <RegistrationDataTable />
      </main>
    </div>
  );
}
