import Link from "next/link";
import { Zap, ShieldCheck, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-700 text-sm relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 border-b border-slate-100 pb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-500 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight font-[family-name:var(--font-outfit)] text-slate-900">
                Event<span className="gradient-text">Link</span>
              </span>
            </Link>

            <p className="text-slate-600 text-sm font-normal max-w-sm leading-relaxed">
              Sri Lanka's leading enterprise SaaS event management platform. Year-round event series, multi-tier LKR ticket processing, WebRTC 4K live streaming, and MongoDB Atlas database security.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> MongoDB Atlas Synced
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-extrabold">
                <Lock className="w-4 h-4 text-slate-600" /> 256-bit SSL Encrypted
              </span>
            </div>
          </div>

          {/* Col 1: Platform */}
          <div className="space-y-3.5">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-xs">Platform Solutions</h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Platform Overview
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  LKR Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Contact Enterprise Sales
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Enterprise Single Sign-On
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Organizer Admin */}
          <div className="space-y-3.5">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-xs">Organizer Portal</h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/organizer/dashboard" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Admin Dashboard
                </Link>
              </li>
              <li>
                <Link href="/organizer/events" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Events Catalog
                </Link>
              </li>
              <li>
                <Link href="/organizer/events/new" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Create New Event
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Organizer Sign In
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Register Organization
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Attendee */}
          <div className="space-y-3.5">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-xs">Attendee Portal</h4>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <Link href="/attendee/tickets" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  Browse Current Events
                </Link>
              </li>
              <li>
                <Link href="/attendee/tickets" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  My Ticket Passes
                </Link>
              </li>
              <li>
                <Link href="/attendee/events/evt_123" className="text-slate-700 hover:text-emerald-600 transition-colors">
                  4K Virtual Stream Room
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 font-semibold">
          <p>© {new Date().getFullYear()} EventLink SaaS Inc. All rights reserved.</p>

          <div className="flex items-center space-x-6">
            <span className="font-mono text-emerald-800 font-bold">Currency: Sri Lankan Rupees (LKR)</span>
            <Link href="#" className="hover:underline hover:text-emerald-700">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:underline hover:text-emerald-700">
              Terms of Service
            </Link>
            <Link href="#" className="hover:underline hover:text-emerald-700">
              Security Compliance
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
