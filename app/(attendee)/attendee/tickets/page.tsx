"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Ticket,
  Calendar,
  Video,
  QrCode,
  Sparkles,
  ExternalLink,
  Clock,
  Search,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface EventItem {
  id: string;
  title: string;
  seasonality: string;
  streamingStatus: "LIVE" | "UPCOMING";
  startDate: string;
  endDate: string;
  location: string;
  streamUrl: string;
  imageUrl: string;
  description: string;
  tiers: { name: string; priceLkr: number; available: boolean }[];
}

const CURRENT_EVENTS: EventItem[] = [
  {
    id: "evt_01",
    title: "Global Tech Summit 2026 Keynote",
    seasonality: "Annual Flagship Series",
    streamingStatus: "LIVE",
    startDate: "Aug 16, 2026 • 02:00 PM",
    endDate: "Aug 18, 2026 • 06:00 PM",
    location: "Shangri-La Colombo / HD Virtual Room",
    streamUrl: "/attendee/events/evt_123",
    imageUrl: "/images/tech_summit.png",
    description: "Join keynotes from tech industry leaders on AI, Cloud Infrastructure, and Next-Gen SaaS.",
    tiers: [
      { name: "Early Bird Pass", priceLkr: 15000, available: true },
      { name: "VIP Experience Pass", priceLkr: 45000, available: true },
      { name: "General Admission", priceLkr: 25000, available: true },
    ],
  },
  {
    id: "evt_02",
    title: "Fall Developer Days & Cloud Keynote",
    seasonality: "Fall 2026 Series",
    streamingStatus: "UPCOMING",
    startDate: "Oct 10, 2026 • 09:00 AM",
    endDate: "Oct 12, 2026 • 05:00 PM",
    location: "Virtual WebRTC Stream Room",
    streamUrl: "/attendee/events/evt_456",
    imageUrl: "/images/developer_days.png",
    description: "Hands-on workshops, cloud native architecture, and live coding sessions with expert engineers.",
    tiers: [
      { name: "Early Bird Pass", priceLkr: 12000, available: true },
      { name: "Developer All-Access", priceLkr: 25000, available: true },
    ],
  },
  {
    id: "evt_03",
    title: "Quarterly Executive Leadership Summit",
    seasonality: "Quarterly Keynote",
    streamingStatus: "UPCOMING",
    startDate: "Nov 20, 2026 • 10:00 AM",
    endDate: "Nov 20, 2026 • 04:00 PM",
    location: "Cinnamon Grand Colombo",
    streamUrl: "",
    imageUrl: "/images/leadership_summit.png",
    description: "Executive strategy sessions focusing on enterprise digital transformation and leadership.",
    tiers: [{ name: "Executive Pass", priceLkr: 60000, available: true }],
  },
];

interface RegisteredTicket {
  id: string;
  eventTitle: string;
  tierName: string;
  priceLkr: number;
  qrCode: string;
  purchaseDate: string;
  streamUrl?: string;
  status: "CONFIRMED" | "CHECKED_IN";
}

const INITIAL_MY_TICKETS: RegisteredTicket[] = [
  {
    id: "tkt_101",
    eventTitle: "Global Tech Summit 2026 Keynote",
    tierName: "VIP Experience Pass",
    priceLkr: 45000,
    qrCode: "EVT-VIP-9821-X",
    purchaseDate: "Aug 16, 2026",
    streamUrl: "/attendee/events/evt_123",
    status: "CONFIRMED",
  },
];

export default function AttendeeTicketsPage() {
  const [activeTab, setActiveTab] = useState<"BROWSE" | "MY_TICKETS">("BROWSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [myTickets, setMyTickets] = useState<RegisteredTicket[]>(INITIAL_MY_TICKETS);
  const [registeredNotice, setRegisteredNotice] = useState<string | null>(null);

  const filteredEvents = CURRENT_EVENTS.filter(
    (evt) =>
      evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.seasonality.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRegister = (eventItem: EventItem, tierName: string, priceLkr: number) => {
    const newTicket: RegisteredTicket = {
      id: `tkt_${Date.now()}`,
      eventTitle: eventItem.title,
      tierName,
      priceLkr,
      qrCode: `EVT-${tierName.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}-LK`,
      purchaseDate: "Aug 16, 2026",
      streamUrl: eventItem.streamUrl,
      status: "CONFIRMED",
    };

    setMyTickets([newTicket, ...myTickets]);
    setRegisteredNotice(`Registered successfully for ${eventItem.title} (${tierName})!`);
    setActiveTab("MY_TICKETS");

    setTimeout(() => {
      setRegisteredNotice(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-6 sm:py-8 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="hero-glow" />

      <main className="max-w-7xl mx-auto space-y-8 relative z-10">
        {/* Top Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-2 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Attendee Ticket Portal
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Current Events & Ticket Passes</h1>
            <p className="text-slate-600 text-sm mt-1 font-normal max-w-2xl leading-relaxed">
              Explore current live events, claim ticket passes in LKR, access 4K WebRTC live stream rooms, and view your QR check-in passes.
            </p>
          </div>

          {/* Pixel-Perfect Tab Navigation Controls */}
          <div className="inline-flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-full border border-slate-200/90 shadow-inner self-start md:self-auto shrink-0">
            <button
              onClick={() => setActiveTab("BROWSE")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "BROWSE"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> Browse Events ({CURRENT_EVENTS.length})
            </button>
            <button
              onClick={() => setActiveTab("MY_TICKETS")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === "MY_TICKETS"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
            >
              <Ticket className="w-3.5 h-3.5" /> My Passes ({myTickets.length})
            </button>
          </div>
        </div>

        {/* Registration Success Toast Notice */}
        {registeredNotice && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm flex items-center gap-3 animate-fade-in shadow-md">
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
            <span className="font-extrabold">{registeredNotice}</span>
          </div>
        )}

        {/* TAB 1: BROWSE CURRENT EVENTS */}
        {activeTab === "BROWSE" && (
          <div className="space-y-6">
            {/* Search Filter Bar */}
            <div className="glass-panel p-3.5 rounded-2xl border border-slate-200 flex items-center gap-4">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3" />
                <input
                  type="text"
                  placeholder="Search current events by title, venue or series..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>
            </div>

            {/* Events Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="glass-panel rounded-3xl border border-slate-200 hover:border-emerald-400 transition-all overflow-hidden glow-emerald shadow-lg flex flex-col justify-between group bg-white"
                >
                  {/* Event Visual Banner */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={evt.imageUrl}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                      {evt.streamingStatus === "LIVE" ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase bg-red-600 text-white shadow-md flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping" /> LIVE NOW
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase bg-emerald-600 text-white shadow-md">
                          <Clock className="w-3 h-3 inline mr-1" /> UPCOMING
                        </span>
                      )}

                      <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold bg-white/90 text-slate-900 backdrop-blur-md border border-white">
                        {evt.seasonality}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 z-10">
                      <h2 className="text-xl font-black text-white tracking-tight leading-snug drop-shadow-md">
                        {evt.title}
                      </h2>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-4 flex-1 bg-white">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{evt.description}</p>

                    <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 font-semibold">
                      <div className="flex items-center gap-2 text-emerald-800">
                        <Calendar className="w-3.5 h-3.5 text-emerald-600" /> <span>{evt.startDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-teal-600" /> <span>{evt.location}</span>
                      </div>
                    </div>

                    {/* Ticket Tiers Options */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="text-[10px] sm:text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                        Available Ticket Tiers (LKR)
                      </div>

                      {evt.tiers.map((tier, tIdx) => (
                        <div
                          key={tIdx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs sm:text-sm"
                        >
                          <div>
                            <div className="font-extrabold text-slate-900">{tier.name}</div>
                            <div className="text-xs font-mono text-emerald-700 font-bold mt-0.5">
                              {formatCurrency(tier.priceLkr * 100)}
                            </div>
                          </div>

                          <button
                            onClick={() => handleRegister(evt, tier.name, tier.priceLkr)}
                            className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all shrink-0"
                          >
                            Get Pass
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs font-bold">
                    <span className="text-emerald-800 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Instant LKR Checkout
                    </span>

                    {evt.streamUrl && (
                      <Link
                        href={evt.streamUrl}
                        className="text-xs font-extrabold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                      >
                        <Video className="w-3.5 h-3.5" /> Stream Room <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MY REGISTERED TICKETS */}
        {activeTab === "MY_TICKETS" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">My Confirmed Ticket Passes</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myTickets.map((tkt) => (
                <div
                  key={tkt.id}
                  className="glass-panel p-6 rounded-3xl border border-slate-200 space-y-5 glow-emerald shadow-xl flex flex-col justify-between bg-white"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {tkt.status}
                      </span>
                      <h3 className="text-xl font-black text-slate-900">{tkt.eventTitle}</h3>
                      <p className="text-xs font-bold text-emerald-700">{tkt.tierName}</p>
                    </div>

                    {/* Encrypted QR Pass Box */}
                    <div className="p-3 bg-slate-900 text-white rounded-2xl text-center shrink-0 shadow-md">
                      <QrCode className="w-12 h-12 text-white mx-auto" />
                      <span className="text-[11px] font-mono font-bold text-emerald-400 block mt-1">
                        {tkt.qrCode}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs sm:text-sm text-slate-700 border-b border-slate-100 pb-3 font-mono font-bold">
                    <span>Paid: {formatCurrency(tkt.priceLkr * 100)}</span>
                    <span>Date: {tkt.purchaseDate}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-xs font-bold">
                    <span className="text-slate-600 flex items-center gap-1.5 font-mono">
                      <Zap className="w-3.5 h-3.5 text-emerald-600" /> WebRTC QR Pass
                    </span>

                    {tkt.streamUrl && (
                      <Link
                        href={tkt.streamUrl}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all"
                      >
                        <Video className="w-3.5 h-3.5" /> Join Live Stream <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
