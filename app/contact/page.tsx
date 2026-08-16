"use client";

import { useState } from "react";
import { Zap, Mail, Building2, User, Phone, CheckCircle2, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-8 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="hero-glow" />

      <main className="max-w-4xl mx-auto space-y-10 relative z-10">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-emerald-600" /> Enterprise Custom Platform
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight font-[family-name:var(--font-outfit)]">
            Contact Enterprise Sales Team
          </h1>
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            Get a tailored quote in Sri Lankan Rupees (LKR) for custom event series, dedicated MongoDB infrastructure, and 24/7 SLA support.
          </p>
        </div>

        {submitted ? (
          <div className="glass-panel p-10 rounded-3xl border border-emerald-300 text-center space-y-4 shadow-2xl bg-white animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Inquiry Received Successfully!</h2>
            <p className="text-slate-600 text-xs font-light max-w-md mx-auto">
              Our enterprise sales lead will reach out to your team within 2 business hours with custom LKR pricing details.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 space-y-6 shadow-2xl bg-white glow-emerald"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-emerald-600 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Kasun Perera"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Work Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-teal-600 absolute left-4 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="kasun@enterprise.lk"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Organization / Company Name
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-emerald-600 absolute left-4 top-3.5" />
                  <input
                    type="text"
                    required
                    placeholder="Lanka Global Media Ltd"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-teal-600 absolute left-4 top-3.5" />
                  <input
                    type="tel"
                    required
                    placeholder="+94 77 123 4567"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                Expected Attendees & Event Scale
              </label>
              <textarea
                rows={4}
                required
                placeholder="Tell us about your event series, expected attendee count, and live streaming requirements..."
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl font-extrabold bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:opacity-95 text-white text-xs shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2 glow-emerald"
            >
              Submit Sales Request <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
