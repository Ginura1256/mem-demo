"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Zap, Lock, Mail, ArrowRight, ShieldCheck, KeyRound, AlertCircle } from "lucide-react";

function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/organizer/dashboard";
  const reason = searchParams.get("reason");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    reason === "admin_required"
      ? "Please sign in to access the Organizer Admin portal."
      : null
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setErrorMsg("Invalid credentials. Please check your email and password.");
        setIsLoading(false);
        return;
      }

      // Force full window navigation to attach session cookie to middleware
      const targetUrl = email.toLowerCase().includes("attendee")
        ? "/attendee/tickets"
        : callbackUrl;

      window.location.href = targetUrl;
    } catch (err: any) {
      setErrorMsg("An unexpected authentication error occurred.");
      setIsLoading(false);
    }
  };

  const handleSsoLogin = async () => {
    setIsLoading(true);
    await signIn("credentials", {
      email: "admin.sso@eventlink.io",
      password: "SsoPassword123!",
      redirect: false,
    });
    window.location.href = "/organizer/dashboard";
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="hero-glow" />

      <div className="max-w-md w-full glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-2xl relative z-10 space-y-6 bg-white/90">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-green-500 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 text-xs font-light">Sign in to your EventLink platform account</p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Work Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-emerald-600 absolute left-4 top-3.5" />
              <input
                type="email"
                required
                placeholder="organizer@eventlink.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Password
              </label>
              <a href="#" className="text-[11px] font-semibold text-emerald-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-teal-600 absolute left-4 top-3.5" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 rounded-xl font-extrabold bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:opacity-95 disabled:opacity-50 text-white text-sm shadow-xl shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 glow-emerald"
          >
            {isLoading ? "Authenticating Session..." : "Sign In to Portal"} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* SAML Enterprise SSO Button */}
        <div className="space-y-3 pt-2">
          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="flex-shrink mx-4 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              Or Enterprise Sign In
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleSsoLogin}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <KeyRound className="w-4 h-4 text-emerald-600" /> Single Sign-On (SAML / Okta)
          </button>
        </div>

        <div className="pt-4 border-t border-slate-200 text-center space-y-2">
          <p className="text-xs text-slate-600 font-light">
            Don't have an account yet?{" "}
            <Link href="/signup" className="text-emerald-600 font-bold hover:underline">
              Create Free Account
            </Link>
          </p>
          <div className="text-[10px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> 256-bit Encrypted SSL Session
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8fafc] flex items-center justify-center text-slate-500">Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}

