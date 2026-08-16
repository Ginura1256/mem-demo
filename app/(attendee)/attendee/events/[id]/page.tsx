import Link from "next/link";
import { Video, ShieldCheck, ArrowLeft, QrCode } from "lucide-react";

export default function AttendeeEventPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-[#07090e] text-white">
      <div className="p-8 max-w-6xl mx-auto space-y-8">
        <Link
          href="/attendee/tickets"
          className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors bg-indigo-950/40 px-3.5 py-1.5 rounded-full border border-indigo-500/20"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to My Tickets
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                LIVE STREAM BROADCAST
              </span>
              <span className="text-gray-400 text-xs font-mono">Event ID: {params.id}</span>
            </div>
            <h1 className="text-3xl font-black text-white">Global Tech Summit 2026 Keynote</h1>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-2 rounded-xl self-start sm:self-auto font-medium">
            <ShieldCheck className="w-4 h-4" /> QR Verified Pass: <span className="font-mono text-white">EVT-VIP-9821-X</span>
          </div>
        </div>

        {/* Video Streaming Room */}
        <div className="glass-panel rounded-2xl overflow-hidden border border-gray-800 aspect-video relative flex items-center justify-center bg-gray-950 shadow-2xl shadow-indigo-950/50">
          <div className="text-center p-8">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mx-auto mb-4 shadow-lg shadow-indigo-500/10">
              <Video className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Live HD Streaming Room</h3>
            <p className="text-gray-400 text-xs max-w-md mx-auto">
              Real-time WebRTC 4K feed running for <strong className="text-white">Global Tech Summit 2026</strong>. Instant attendee check-in complete.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
