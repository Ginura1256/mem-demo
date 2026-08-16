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
    <div className="min-h-screen bg-[#07090e] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="hero-glow" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Side: Brand Highlight Banner */}
        <div className="lg:col-span-5 space-y-6 text-left hidden lg:block">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Enterprise SaaS Engine
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white leading-tight">
            Join the Next Era of <span className="gradient-text">Event Technology</span>
          </h1>

          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Create multi-tier ticketing, manage live stream rooms, and automate Stripe Connect payout splits in Sri Lankan Rupees.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3 text-xs text-gray-300">
              <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span>Encrypted MongoDB Atlas Data Security</span>
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-300">
              <div className="p-2 rounded-lg bg-purple-600/20 text-purple-400 border border-purple-500/30">
                <Globe className="w-4 h-4" />
              </div>
              <span>Multi-Tenant Payout Splits & Ledger</span>
            </div>
          </div>
        </div>

        {/* Right Side: High-End Glassmorphism Form Card */}
        <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl space-y-6 glow-purple">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/30">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight">Get Started Free</h2>
            <p className="text-gray-400 text-xs font-light">
              Plan selected: <strong className="text-indigo-400 font-mono uppercase font-bold">{initialPlan}</strong>
            </p>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs flex items-center gap-3 animate-shake">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Account Role Tabs */}
          <div className="grid grid-cols-2 gap-2 bg-gray-950/90 p-1.5 rounded-2xl border border-gray-800/90">
            <button
              type="button"
              onClick={() => setRole("ORGANIZER")}
              className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                role === "ORGANIZER"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Event Organizer
            </button>
            <button
              type="button"
              onClick={() => setRole("ATTENDEE")}
              className={`py-2.5 rounded-xl text-xs font-extrabold transition-all ${
                role === "ATTENDEE"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Attendee Pass
            </button>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-indigo-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="Kasun Perera"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-gray-600"
                />
              </div>
            </div>

            {role === "ORGANIZER" && (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Organization / Company Name
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-purple-400 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Acme Events Ltd"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-pink-400 absolute left-4 top-3.5" />
                <input
                  type="email"
                  required
                  placeholder="kasun@eventlink.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-gray-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                Secure Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-amber-400 absolute left-4 top-3.5" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-gray-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 disabled:opacity-50 text-white text-sm shadow-xl shadow-indigo-600/35 transition-all flex items-center justify-center gap-2 glow-purple"
            >
              {isLoading ? "Saving User to MongoDB Atlas..." : "Create Free Account"} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-4 border-t border-gray-800 text-center">
            <p className="text-xs text-gray-400 font-light">
              Already registered?{" "}
              <Link href="/login" className="text-indigo-400 font-bold hover:underline">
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
    <Suspense fallback={<div className="min-h-screen bg-[#07090e] flex items-center justify-center text-gray-400">Loading...</div>}>
      <SignupForm />
    </Suspense>
  );
}

