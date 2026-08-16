"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Plus,
  Search,
  Video,
  Ticket,
  Users,
  QrCode,
  Sparkles,
  ExternalLink,
  Clock,
  Grid,
  List,
  ShieldCheck,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface EventItem {
  id: string;
  title: string;
  slug: string;
  seasonality: string;
  streamingStatus: "LIVE" | "UPCOMING" | "DRAFT" | "ENDED";
  startDate: string;
  endDate: string;
  location: string;
  streamUrl: string;
  totalTicketsSold: number;
  totalCapacity: number;
  grossRevenueLkr: number;
  imageUrl: string;
  tiers: { name: string; priceLkr: number; sold: number; capacity: number }[];
}

const MOCK_EVENTS: EventItem[] = [
  {
    id: "evt_01",
    title: "Global Tech Summit 2026 Keynote",
    slug: "global-tech-summit-2026",
    seasonality: "Annual Flagship Series",
    streamingStatus: "LIVE",
    startDate: "Aug 16, 2026 • 02:00 PM",
    endDate: "Aug 18, 2026 • 06:00 PM",
    location: "Shangri-La Colombo / HD Virtual Room",
    streamUrl: "/attendee/events/evt_123",
    totalTicketsSold: 1420,
    totalCapacity: 1500,
    grossRevenueLkr: 42850000,
    imageUrl: "/images/tech_summit.png",
    tiers: [
      { name: "Early Bird Pass", priceLkr: 15000, sold: 800, capacity: 800 },
      { name: "VIP Experience Pass", priceLkr: 45000, sold: 420, capacity: 500 },
      { name: "General Admission", priceLkr: 25000, sold: 200, capacity: 200 },
    ],
  },
  {
    id: "evt_02",
    title: "Fall Developer Days & Cloud Keynote",
    slug: "fall-developer-days-2026",
    seasonality: "Fall 2026 Series",
    streamingStatus: "UPCOMING",
    startDate: "Oct 10, 2026 • 09:00 AM",
    endDate: "Oct 12, 2026 • 05:00 PM",
    location: "Virtual WebRTC Stream Room",
    streamUrl: "/attendee/events/evt_456",
    totalTicketsSold: 650,
    totalCapacity: 2000,
    grossRevenueLkr: 16250000,
    imageUrl: "/images/developer_days.png",
    tiers: [
      { name: "Early Bird Pass", priceLkr: 12000, sold: 500, capacity: 1000 },
      { name: "Developer All-Access", priceLkr: 25000, sold: 150, capacity: 1000 },
    ],
  },
  {
    id: "evt_03",
    title: "Quarterly Executive Leadership Summit",
    slug: "quarterly-leadership-summit",
    seasonality: "Quarterly Keynote",
    streamingStatus: "DRAFT",
    startDate: "Nov 20, 2026 • 10:00 AM",
    endDate: "Nov 20, 2026 • 04:00 PM",
    location: "Cinnamon Grand Colombo",
    streamUrl: "",
    totalTicketsSold: 0,
    totalCapacity: 300,
    grossRevenueLkr: 0,
    imageUrl: "/images/leadership_summit.png",
    tiers: [{ name: "Executive Pass", priceLkr: 60000, sold: 0, capacity: 300 }],
  },
];

export default function OrganizerEventsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"GRID" | "LIST">("GRID");

  const filteredEvents = MOCK_EVENTS.filter((evt) => {
    const matchesSearch =
      evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.seasonality.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "ALL" || evt.streamingStatus === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const totalTicketsSold = MOCK_EVENTS.reduce((sum, e) => sum + e.totalTicketsSold, 0);
  const totalMaxCapacity = MOCK_EVENTS.reduce((sum, e) => sum + e.totalCapacity, 0);
  const overallOccupancyPct = Math.round((totalTicketsSold / totalMaxCapacity) * 100);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-10 px-6 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="hero-glow" />

      <main className="max-w-7xl mx-auto space-y-10 relative z-10">
        {/* Top Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Active Event Inventory
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Event Management Catalog</h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1.5 font-light max-w-2xl leading-relaxed">
              Overview of published event series, virtual live stream rooms, attendee check-in validation, and seat capacities.
            </p>
          </div>

          <Link
            href="/organizer/events/new"
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 hover:opacity-95 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/25 flex items-center gap-2 self-start md:self-auto glow-emerald transition-all"
          >
            <Plus className="w-4 h-4" /> Create New Event
          </Link>
        </div>

        {/* Operational Event Metrics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold uppercase mb-2">
              <span>Total Hosted Events</span>
              <Calendar className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900">{MOCK_EVENTS.length} Events</div>
            <div className="text-[11px] text-emerald-700 mt-2 font-semibold">2 Published • 1 Draft</div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold uppercase mb-2">
              <span>Active Live Streams</span>
              <Video className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
              1 Stream
            </div>
            <div className="text-[11px] text-emerald-600 mt-2 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" /> WebRTC 4K Active
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold uppercase mb-2">
              <span>Tickets Sold / Capacity</span>
              <Ticket className="w-4 h-4 text-green-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900">
              {totalTicketsSold} / {totalMaxCapacity}
            </div>
            <div className="text-[11px] text-teal-700 mt-2 font-semibold">
              {overallOccupancyPct}% Total Occupancy
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-slate-200">
            <div className="flex items-center justify-between text-slate-500 text-[11px] font-bold uppercase mb-2">
              <span>Checked-In Attendees</span>
              <QrCode className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900">1,840 Verified</div>
            <div className="text-[11px] text-emerald-700 mt-2 font-semibold">88.9% QR Check-in Rate</div>
          </div>
        </div>

        {/* Filter & View Switcher Toolbar */}
        <div className="glass-panel p-4 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search by event title, series or venue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Status Filter Buttons & View Mode */}
          <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              {["ALL", "LIVE", "UPCOMING", "DRAFT"].map((status) => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                    selectedStatus === status
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/25"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {status === "ALL" ? "All Events" : status}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setViewMode("GRID")}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === "GRID" ? "bg-emerald-600 text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("LIST")}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === "LIST" ? "bg-emerald-600 text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Events Grid Display */}
        <div className={viewMode === "GRID" ? "grid grid-cols-1 md:grid-cols-2 gap-8" : "space-y-6"}>
          {filteredEvents.map((evt) => {
            const soldPercentage = Math.round((evt.totalTicketsSold / evt.totalCapacity) * 100);

            return (
              <div
                key={evt.id}
                className="glass-panel rounded-3xl border border-slate-200 hover:border-emerald-400 transition-all overflow-hidden glow-emerald shadow-xl flex flex-col justify-between group bg-white"
              >
                {/* Event Visual Banner Image */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <img
                    src={evt.imageUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />

                  {/* Badges on Top of Image */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    {evt.streamingStatus === "LIVE" ? (
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-red-600 text-white shadow-md flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white animate-ping" /> LIVE NOW
                      </span>
                    ) : evt.streamingStatus === "UPCOMING" ? (
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-600 text-white shadow-md">
                        <Clock className="w-3 h-3 inline mr-1" /> UPCOMING
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-amber-500 text-white">
                        DRAFT MODE
                      </span>
                    )}

                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/90 text-slate-900 backdrop-blur-md border border-white">
                      {evt.seasonality}
                    </span>
                  </div>

                  {/* Event Title Over Image */}
                  <div className="absolute bottom-4 left-6 right-6 z-10">
                    <h2 className="text-2xl font-black text-white tracking-tight leading-tight drop-shadow-md">
                      {evt.title}
                    </h2>
                    <div className="text-xs text-slate-200 flex flex-wrap items-center gap-3 font-medium mt-1">
                      <span>📅 {evt.startDate}</span>
                      <span>📍 {evt.location}</span>
                    </div>
                  </div>
                </div>

                {/* Body Details & Tiers */}
                <div className="p-6 space-y-6 flex-1 bg-white">
                  {/* Capacity Bar */}
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Total Capacity</div>
                      <div className="text-xl font-black text-slate-900">{evt.totalTicketsSold} / {evt.totalCapacity} Seats</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Occupancy Rate</div>
                      <div className="text-sm font-bold text-emerald-700">{soldPercentage}% Sold Out</div>
                    </div>
                  </div>

                  {/* Ticket Tiers */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-700 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Ticket className="w-3.5 h-3.5 text-emerald-600" /> Active Ticket Tiers
                      </span>
                      <span className="text-[11px] text-slate-500">Inventory Status</span>
                    </div>

                    <div className="space-y-2">
                      {evt.tiers.map((tier, tIdx) => (
                        <div
                          key={tIdx}
                          className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
                        >
                          <div>
                            <span className="font-bold text-slate-900">{tier.name}</span>
                            <span className="text-slate-500 font-mono text-[11px] ml-2">
                              {formatCurrency(tier.priceLkr * 100)}
                            </span>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold">
                            {tier.sold} / {tier.capacity} sold
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
                  <span className="text-[11px] text-slate-500 font-mono flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Database Record ID
                  </span>

                  <div className="flex items-center gap-2">
                    <Link
                      href="/organizer/dashboard"
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                    >
                      <QrCode className="w-3.5 h-3.5 text-emerald-600" /> QR Ledger
                    </Link>

                    {evt.streamUrl && (
                      <Link
                        href={evt.streamUrl}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/25 transition-all"
                      >
                        <Video className="w-3.5 h-3.5" /> Virtual Room <ExternalLink className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
