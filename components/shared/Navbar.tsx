"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Zap,
  ArrowRight,
  Ticket,
  Calendar,
  LayoutDashboard,
  Layers,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Menu,
  X,
  Video,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const userRole = session?.user?.role;
  const isAdminOrOrganizer = userRole === "ADMIN" || userRole === "ORGANIZER";

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  // Get User Initials
  const getUserInitials = (name?: string | null, email?: string | null) => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    if (email) return email[0].toUpperCase();
    return "U";
  };

  return (
    <>
      {/* Click Backdrop Overlay to Close Dropdown or Mobile Menu */}
      {(dropdownOpen || mobileMenuOpen) && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-[2px]"
          onClick={() => {
            setDropdownOpen(false);
            setMobileMenuOpen(false);
          }}
        />
      )}

      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-500 flex items-center justify-center shadow-md shadow-emerald-500/25 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight font-[family-name:var(--font-outfit)] text-slate-900">
              Event<span className="gradient-text">Link</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-100/90 p-1.5 rounded-full border border-slate-200 shadow-inner">
            <Link
              href="/"
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                isActive("/") && pathname === "/"
                  ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                  : "text-slate-700 hover:text-emerald-700 hover:bg-white"
              }`}
            >
              Platform
            </Link>

            <Link
              href="/pricing"
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                isActive("/pricing")
                  ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                  : "text-slate-700 hover:text-emerald-700 hover:bg-white"
              }`}
            >
              Pricing
            </Link>

            {/* ADMIN & ORGANIZER ONLY LINKS - Visible strictly upon login */}
            {isAdminOrOrganizer && (
              <>
                <Link
                  href="/organizer/dashboard"
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                    isActive("/organizer/dashboard")
                      ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                      : "text-slate-700 hover:text-emerald-700 hover:bg-white"
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
                  <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                    ADMIN
                  </span>
                </Link>

                <Link
                  href="/organizer/events"
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                    pathname === "/organizer/events"
                      ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                      : "text-slate-700 hover:text-emerald-700 hover:bg-white"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" /> Events
                </Link>

                <Link
                  href="/organizer/events/new"
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                    isActive("/organizer/events/new")
                      ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                      : "text-slate-700 hover:text-emerald-700 hover:bg-white"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Create Event
                </Link>
              </>
            )}

            <Link
              href="/attendee/tickets"
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                isActive("/attendee/tickets")
                  ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                  : "text-slate-700 hover:text-emerald-700 hover:bg-white"
              }`}
            >
              <Ticket className="w-3.5 h-3.5" /> Attendee Portal
            </Link>

            <Link
              href="/attendee/vod"
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                isActive("/attendee/vod")
                  ? "text-white bg-emerald-600 shadow-md shadow-emerald-600/30"
                  : "text-slate-700 hover:text-emerald-700 hover:bg-white"
              }`}
            >
              <Video className="w-3.5 h-3.5" /> VOD Library
            </Link>
          </nav>

          {/* Right Side: User Profile & Mobile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {session?.user ? (
              <div className="relative">
                {/* Logged In User Profile Pill */}
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center space-x-2 p-1.5 pr-2.5 sm:pr-3 rounded-full bg-slate-50 border border-slate-200 hover:border-emerald-400 transition-all shadow-sm group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 via-teal-500 to-green-500 flex items-center justify-center text-white text-xs font-black shadow-sm">
                    {getUserInitials(session.user.name, session.user.email)}
                  </div>
                  <div className="text-left hidden sm:block">
                    <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      {session.user.name || "Authenticated User"}
                      <span className="px-1.5 py-0.2 rounded text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {userRole || "ORGANIZER"}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono truncate max-w-[140px]">
                      {session.user.email}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-600 transition-colors" />
                </button>

                {/* Desktop Account Dropdown */}
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xl space-y-3.5 z-50 animate-fade-in">
                    <div className="border-b border-slate-100 pb-3">
                      <p className="text-xs font-extrabold text-slate-900">{session.user.name || "Authenticated User"}</p>
                      <p className="text-[11px] text-slate-500 font-mono mt-0.5">{session.user.email}</p>
                      <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> {userRole || "ORGANIZER"} Account
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <LogOut className="w-3.5 h-3.5 text-red-500" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-3 py-2 text-xs font-bold text-slate-700 hover:text-emerald-700 transition-colors"
                >
                  Sign In
                </Link>

                <Link
                  href="/organizer/events/new"
                  className="px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-600/25 transition-all flex items-center gap-1.5 sm:gap-2 group glow-emerald"
                >
                  Host Event <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </>
            )}

            {/* Mobile Hamburger Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors border border-slate-200 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-emerald-600" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl px-4 py-5 space-y-3 animate-fade-in shadow-xl relative z-50">
            <div className="flex flex-col space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                  isActive("/") && pathname === "/"
                    ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>Platform Overview</span>
              </Link>

              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                  isActive("/pricing")
                    ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>Pricing Plans</span>
              </Link>

              {isAdminOrOrganizer && (
                <>
                  <Link
                    href="/organizer/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                      isActive("/organizer/dashboard")
                        ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4 text-emerald-600" /> Admin Dashboard
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                      ADMIN
                    </span>
                  </Link>

                  <Link
                    href="/organizer/events"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                      pathname === "/organizer/events"
                        ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-emerald-600" /> Manage Events
                    </span>
                  </Link>

                  <Link
                    href="/organizer/events/new"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                      isActive("/organizer/events/new")
                        ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-600" /> Create Event
                    </span>
                  </Link>
                </>
              )}

              <Link
                href="/attendee/tickets"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                  isActive("/attendee/tickets")
                    ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Ticket className="w-4 h-4 text-emerald-600" /> Attendee Portal
                </span>
              </Link>

              <Link
                href="/attendee/vod"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between transition-all ${
                  isActive("/attendee/vod")
                    ? "bg-emerald-50 text-emerald-700 font-black border border-emerald-200"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Video className="w-4 h-4 text-emerald-600" /> VOD Library
                </span>
              </Link>
            </div>

            {session?.user && (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-200">
                  <p className="text-xs font-black text-slate-900">{session.user.name || "Authenticated User"}</p>
                  <p className="text-[11px] text-slate-500 font-mono">{session.user.email}</p>
                </div>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
                >
                  <LogOut className="w-4 h-4 text-red-500" /> Sign Out
                </button>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
}

