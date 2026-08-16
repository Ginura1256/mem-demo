import Link from "next/link";
import { Zap, ShieldCheck, Lock, Globe, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-700 text-sm relative z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-14">
        {/* Main Grid: 2 columns on mobile, 5 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 border-b border-slate-100 pb-10 sm:pb-12">
          {/* Brand Col: Spans 2 columns on mobile */}
          <div className="col-span-2 space-y-4 pr-0 md:pr-4">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-500 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-black tracking-tight font-[family-name:var(--font-outfit)] text-slate-900">
                Event<span className="gradient-text">Link</span>
              </span>
            </Link>

            <p className="text-slate-600 text-xs sm:text-sm font-light max-w-sm leading-relaxed">
              Sri Lanka's leading enterprise SaaS event management platform. Multi-tier LKR ticketing, WebRTC 4K live streaming, and enterprise cloud database security.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Database Synced
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold">
                <Lock className="w-3.5 h-3.5 text-slate-500" /> SSL Secured
              </span>
            </div>
          </div>

          {/* Col 1: Platform Solutions */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-[11px] sm:text-xs flex items-center gap-1.5">
              Platform <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link href="/" className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group">
                  Overview <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group">
                  LKR Pricing <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group">
                  Sales Team <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-600 hover:text-emerald-600 transition-colors flex items-center gap-1 group">
                  SSO Login <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Organizer Portal */}
          <div className="space-y-3">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-[11px] sm:text-xs flex items-center gap-1.5">
              Organizers <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link href="/organizer/dashboard" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/organizer/events" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Events Catalog
                </Link>
              </li>
              <li>
                <Link href="/organizer/events/new" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Create Event
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Register Org
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Attendee Portal: Spans 2 cols on mobile */}
          <div className="col-span-2 md:col-span-1 space-y-3 border-t md:border-t-0 pt-6 md:pt-0 border-slate-100">
            <h4 className="font-black text-slate-900 uppercase tracking-wider text-[11px] sm:text-xs flex items-center gap-1.5">
              Attendees <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 text-xs sm:text-sm font-medium">
              <li>
                <Link href="/attendee/tickets" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Browse Events
                </Link>
              </li>
              <li>
                <Link href="/attendee/tickets" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  My Tickets & QR
                </Link>
              </li>
              <li>
                <Link href="/attendee/events/evt_123" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  4K Stream Room
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Stacked neatly on mobile, row on desktop */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} EventLink SaaS Inc. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-xs">
            <span className="font-mono text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              LKR Currency Settlement
            </span>
            <Link href="#" className="hover:text-emerald-600 transition-colors">
              Privacy
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="#" className="hover:text-emerald-600 transition-colors">
              Terms
            </Link>
            <span className="text-slate-300">•</span>
            <Link href="#" className="hover:text-emerald-600 transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

