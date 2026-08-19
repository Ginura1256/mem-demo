"use client";

import { useState } from "react";
import Link from "next/link";
import { Video, ShieldCheck, ArrowLeft, QrCode, PlayCircle, ShoppingCart, Lock } from "lucide-react";

export default function AttendeeEventPage({ params }: { params: { id: string } }) {
  // Mock states to demonstrate different views for the VOD feature
  const [viewState, setViewState] = useState<"LIVE" | "VOD_ACCESS" | "VOD_NO_ACCESS">("LIVE");

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 relative overflow-hidden">
      <div className="hero-glow" />
      <div className="p-8 max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Mock State Controls (For Demo Purposes) */}
        <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
          <span className="text-sm font-bold text-slate-600">Preview Mode:</span>
          <div className="flex gap-2">
            <button onClick={() => setViewState("LIVE")} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${viewState === 'LIVE' ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>Live Stream</button>
            <button onClick={() => setViewState("VOD_ACCESS")} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${viewState === 'VOD_ACCESS' ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>VOD (Purchased)</button>
            <button onClick={() => setViewState("VOD_NO_ACCESS")} className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${viewState === 'VOD_NO_ACCESS' ? 'bg-orange-600 text-white shadow-md' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>VOD (No Access)</button>
          </div>
        </div>

        <Link
          href="/attendee/tickets"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-700 hover:text-indigo-800 transition-colors bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-200"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My Tickets
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {viewState === "LIVE" ? (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200 flex items-center gap-1.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  LIVE STREAM BROADCAST
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center gap-1.5 shadow-sm">
                  ON DEMAND RECORDING
                </span>
              )}
              <span className="text-slate-500 text-xs font-mono">Event ID: {params.id}</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Global Tech Summit 2026 Keynote</h1>
          </div>

          {viewState === "VOD_NO_ACCESS" ? (
            <div className="flex items-center gap-2 text-xs text-orange-800 bg-orange-50 border border-orange-200 px-3.5 py-2 rounded-xl self-start sm:self-auto font-bold shadow-sm">
              <Lock className="w-4 h-4" /> VOD Pass Required
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl self-start sm:self-auto font-bold shadow-sm">
              <ShieldCheck className="w-4 h-4" /> QR Verified Pass: <span className="font-mono text-emerald-700">EVT-VIP-9821-X</span>
            </div>
          )}
        </div>

        {/* Video Streaming Room / VOD Player */}
        {viewState === "VOD_NO_ACCESS" ? (
          <div className="glass-panel rounded-3xl overflow-hidden border border-slate-200 flex flex-col items-center justify-center bg-white shadow-xl py-20 px-4 text-center">
             <div className="w-20 h-20 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 mb-6 shadow-md">
                <Lock className="w-10 h-10" />
             </div>
             <h3 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Event Recording Available</h3>
             <p className="text-slate-600 text-sm max-w-lg mb-8 font-medium leading-relaxed">
               This event has ended, but the high-quality recording is available on-demand. Purchase a VOD pass to get lifetime access to the keynote and all panel sessions.
             </p>
             <button className="px-8 py-4 rounded-xl font-extrabold bg-gradient-to-r from-orange-600 to-amber-600 hover:opacity-95 text-white shadow-lg shadow-orange-600/25 flex items-center gap-3 transition-all transform hover:scale-105">
                <ShoppingCart className="w-5 h-5" /> Buy VOD Pass - 15,000 LKR
             </button>
          </div>
        ) : (
          <div className="glass-panel rounded-3xl overflow-hidden border border-slate-200 aspect-video relative flex items-center justify-center bg-slate-50 shadow-xl shadow-slate-200/50 group">
            {viewState === "VOD_ACCESS" && (
               <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-20 backdrop-blur-[2px]">
                  <PlayCircle className="w-24 h-24 text-indigo-600 drop-shadow-xl" />
               </div>
            )}
            <div className="text-center p-8 z-10 pointer-events-none">
              <div className="w-16 h-16 rounded-2xl bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-600 mx-auto mb-4 shadow-md">
                {viewState === "VOD_ACCESS" ? <PlayCircle className="w-8 h-8" /> : <Video className="w-8 h-8" />}
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">
                {viewState === "VOD_ACCESS" ? "High-Quality VOD Recording" : "Live HD Streaming Room"}
              </h3>
              <p className="text-slate-500 text-xs max-w-md mx-auto font-medium leading-relaxed">
                {viewState === "VOD_ACCESS" 
                  ? "Accessing the recorded stream for Global Tech Summit 2026. You have full playback control." 
                  : <>Real-time WebRTC 4K feed running for <strong className="text-slate-700">Global Tech Summit 2026</strong>. Instant attendee check-in complete.</>}
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
