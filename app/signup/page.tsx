"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Zap,
  Lock,
  Mail,
  User,
  Building,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Globe,
} from "lucide-react";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPlan = searchParams.get("plan") || "starter";

  const [role, setRole] = useState<"ORGANIZER" | "ATTENDEE">("ORGANIZER");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          organizationName: orgName,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to register account.");
      }

      setSuccessMsg("Account created successfully! Connecting to portal...");

      setTimeout(() => {
        if (role === "ATTENDEE") {
          router.push("/attendee/tickets");
        } else {
          router.push("/organizer/dashboard");
        }
      }, 1000);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred during registration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="hero-glow" />

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Side: Brand Highlight Banner */}
        <div className="lg:col-span-5 space-y-6 text-left hidden lg:block">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Enterprise SaaS Engine
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-900 leading-tight font-[family-name:var(--font-outfit)]">
            Join the Next Era of <span className="gradient-text">Event Technology</span>
          </h1>

          <p className="text-slate-600 text-sm font-normal leading-relaxed">
            Create multi-tier ticketing, manage live stream rooms, and automate Stripe Connect payout splits in Sri Lankan Rupees.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-xs text-slate-700 font-semibold bg-emerald-50/60 p-3 rounded-2xl border border-emerald-200/80">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-300">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span>Encrypted Enterprise Data Security</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-700 font-semibold bg-teal-50/60 p-3 rounded-2xl border border-teal-200/80">
              <div className="p-2 rounded-xl bg-teal-100 text-teal-700 border border-teal-300">
                <Globe className="w-4 h-4" />
              </div>
              <span>Multi-Tenant Payout Splits & Ledger</span>
            </div>
          </div>
        </div>

        {/* Right Side: High-End Glassmorphism Form Card */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-2xl space-y-6 bg-white glow-emerald">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-500 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Get Started Free</h2>
            <p className="text-slate-500 text-xs font-light">
              Plan selected: <strong className="text-emerald-700 font-mono uppercase font-bold">{initialPlan}</strong>
            </p>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-3">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Account Role Tabs */}
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setRole("ORGANIZER")}
              className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                role === "ORGANIZER"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Event Organizer
            </button>
            <button
              type="button"
              onClick={() => setRole("ATTENDEE")}
              className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                role === "ATTENDEE"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Attendee Pass
            </button>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="Kasun Perera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            {role === "ORGANIZER" && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Organization / Company Name
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-teal-600 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Acme Events Ltd"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 font-medium"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-emerald-600 absolute left-4 top-3.5" />
                <input
                  type="email"
                  required
                  placeholder="kasun@eventlink.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Secure Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-teal-600 absolute left-4 top-3.5" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl font-extrabold bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:opacity-95 disabled:opacity-50 text-white text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 glow-emerald"
            >
              {isLoading ? "Creating Enterprise Account..." : "Create Free Account"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-600 font-light">
              Already registered?{" "}
              <Link href="/login" className="text-emerald-600 font-bold hover:underline">
                Sign In to Portal
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8fafc] flex items-center justify-center text-slate-500">Loading...</div>}>
      <SignupForm />
    </Suspense>
  );
}
