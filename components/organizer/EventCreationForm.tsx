"use client";

import { useState, useTransition } from "react";
import {
  Calendar,
  Layers,
  Plus,
  Trash2,
  Video,
  CheckCircle2,
  Sparkles,
  DollarSign,
  UploadCloud,
  Clock,
  Globe,
  Tag,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface TicketTierInput {
  name: string;
  tierType: "EARLY_BIRD" | "GENERAL_ADMISSION" | "VIP" | "VIRTUAL_PASS";
  priceInLkr: number;
  capacity: number;
}

export function EventCreationForm() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPending, startTransition] = useTransition();
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form Fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [seasonality, setSeasonality] = useState("ANNUAL_SERIES");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [streamUrl, setStreamUrl] = useState("");
  const [location, setLocation] = useState("Colombo Conference Center / Virtual Stream");

  const [ticketTiers, setTicketTiers] = useState<TicketTierInput[]>([
    { name: "Early Bird Pass", tierType: "EARLY_BIRD", priceInLkr: 15000, capacity: 100 },
    { name: "VIP Experience Pass", tierType: "VIP", priceInLkr: 45000, capacity: 50 },
  ]);

  const handleAddTier = () => {
    setTicketTiers([
      ...ticketTiers,
      { name: "General Admission Pass", tierType: "GENERAL_ADMISSION", priceInLkr: 25000, capacity: 250 },
    ]);
  };

  const handleRemoveTier = (index: number) => {
    setTicketTiers(ticketTiers.filter((_, i) => i !== index));
  };

  const handleTierChange = (index: number, field: keyof TicketTierInput, value: any) => {
    const updated = [...ticketTiers];
    updated[index] = { ...updated[index], [field]: value };
    setTicketTiers(updated);
  };

  // Calculate Total Potential Revenue in LKR
  const totalPotentialRevenueLkr = ticketTiers.reduce(
    (sum, tier) => sum + tier.priceInLkr * tier.capacity,
    0
  );

  const totalCapacity = ticketTiers.reduce((sum, tier) => sum + tier.capacity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);

    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccessMsg(
        `Event "${title || "New Enterprise Summit 2026"}" published to MongoDB! Total inventory: ${totalCapacity} tickets (${formatCurrency(
          totalPotentialRevenueLkr * 100
        )} potential).`
      );
      setTitle("");
      setDescription("");
      setStreamUrl("");
    });
  };

  return (
    <div className="space-y-8">
      {/* Interactive Step Progress Stepper */}
      <div className="glass-panel p-4 rounded-2xl border border-gray-800 flex items-center justify-between gap-2 max-w-2xl mx-auto">
        <button
          type="button"
          onClick={() => setActiveStep(1)}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeStep === 1
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30"
              : "text-gray-400 hover:text-white hover:bg-gray-800/40"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center text-[10px]">
            1
          </span>
          Overview & Series
        </button>

        <button
          type="button"
          onClick={() => setActiveStep(2)}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeStep === 2
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30"
              : "text-gray-400 hover:text-white hover:bg-gray-800/40"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center text-[10px]">
            2
          </span>
          Dates & Live Stream
        </button>

        <button
          type="button"
          onClick={() => setActiveStep(3)}
          className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            activeStep === 3
              ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30"
              : "text-gray-400 hover:text-white hover:bg-gray-800/40"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center text-[10px]">
            3
          </span>
          Tickets & Pricing
        </button>
      </div>

      {/* Main Form Container */}
      <form onSubmit={handleSubmit} className="glass-panel p-8 sm:p-10 rounded-3xl border border-gray-800 shadow-2xl space-y-8 glow-purple">
        {successMsg && (
          <div className="p-5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center gap-3 animate-fade-in">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <h4 className="font-bold text-white text-sm">Event Published Successfully!</h4>
              <p className="text-xs text-emerald-300/80 mt-0.5">{successMsg}</p>
            </div>
          </div>
        )}

        {/* STEP 1: Overview & Series */}
        {activeStep === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-800/80 pb-4">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 tracking-tight">
                  <Calendar className="w-5 h-5 text-indigo-400" /> Event Identity & Seasonality
                </h3>
                <p className="text-gray-400 text-xs mt-1">Configure event title, series tags, and promotional details</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Step 1 of 3
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Event Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Enterprise Global Tech Summit 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Seasonality Series
                </label>
                <select
                  value={seasonality}
                  onChange={(e) => setSeasonality(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all font-medium"
                >
                  <option value="ANNUAL_SERIES">Annual Flagship Series 2026</option>
                  <option value="SPRING_2026">Spring Tech Summit 2026</option>
                  <option value="FALL_2026">Fall Developer Conference 2026</option>
                  <option value="QUARTERLY_SUMMIT">Quarterly Leadership Keynote</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Event Venue / Location
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shangri-La Colombo / Virtual Stream"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Event Summary / Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe keynotes, panel sessions, and speaker line-ups for attendees..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
                />
              </div>

              {/* Banner Image Mockup Upload */}
              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Promotional Event Banner
                </label>
                <div className="border-2 border-dashed border-gray-800 hover:border-indigo-500/50 rounded-2xl p-8 text-center bg-gray-950/40 cursor-pointer transition-all">
                  <UploadCloud className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                  <p className="text-xs font-bold text-white">Click or drag banner image here</p>
                  <p className="text-[11px] text-gray-500 mt-1">PNG, JPG or WebP up to 10MB (1920x1080 recommended)</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="px-6 py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
              >
                Next: Dates & Live Stream <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Dates & Live Stream */}
        {activeStep === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-800/80 pb-4">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 tracking-tight">
                  <Clock className="w-5 h-5 text-purple-400" /> Event Timing & Virtual Streaming Room
                </h3>
                <p className="text-gray-400 text-xs mt-1">Set start & end dates and connect WebRTC live streaming endpoints</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                Step 2 of 3
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  Start Date & Time
                </label>
                <input
                  type="datetime-local"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                  End Date & Time
                </label>
                <input
                  type="datetime-local"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-2">
                  <Video className="w-4 h-4 text-pink-400" /> Virtual Stream Room Endpoint (WebRTC / HLS)
                </label>
                <input
                  type="url"
                  placeholder="https://stream.eventlink.io/room/evt_live_summit_2026"
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-gray-900/80 border border-gray-700/80 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
                />
              </div>

              <div className="md:col-span-2 glass-card p-5 rounded-2xl border border-gray-800 flex items-center justify-between text-xs text-gray-300">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Encrypted QR check-in validation will be automatically enforced for stream entry.</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="px-5 py-3 rounded-xl font-bold bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs"
              >
                Back: Overview
              </button>
              <button
                type="button"
                onClick={() => setActiveStep(3)}
                className="px-6 py-3 rounded-xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
              >
                Next: Tickets & Pricing <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Tickets & Pricing */}
        {activeStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between border-b border-gray-800/80 pb-4">
              <div>
                <h3 className="text-xl font-black text-white flex items-center gap-2 tracking-tight">
                  <Layers className="w-5 h-5 text-pink-400" /> Ticket Tiers & Capacity Pricing (LKR)
                </h3>
                <p className="text-gray-400 text-xs mt-1">Configure pricing tiers, capacity locks, and automated Stripe Connect payout splits</p>
              </div>
              <button
                type="button"
                onClick={handleAddTier}
                className="px-4 py-2 text-xs font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/30 transition-all"
              >
                <Plus className="w-4 h-4" /> Add Ticket Tier
              </button>
            </div>

            {/* Live Revenue & Capacity Summary Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 rounded-2xl border border-gray-800 bg-indigo-950/30">
                <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase mb-1">
                  <span>Total Potential Revenue (LKR)</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-black text-white">
                  {formatCurrency(totalPotentialRevenueLkr * 100)}
                </div>
                <div className="text-[11px] text-emerald-400 mt-1 font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> Stripe Connect Auto-Settlement Enabled
                </div>
              </div>

              <div className="glass-card p-5 rounded-2xl border border-gray-800 bg-purple-950/30">
                <div className="flex items-center justify-between text-gray-400 text-xs font-bold uppercase mb-1">
                  <span>Total Seat Inventory</span>
                  <Tag className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl font-black text-white">{totalCapacity} Total Seats</div>
                <div className="text-[11px] text-purple-300 mt-1 font-semibold">
                  Across {ticketTiers.length} Active Pricing Tiers
                </div>
              </div>
            </div>

            {/* Dynamic Tier Cards */}
            <div className="space-y-4">
              {ticketTiers.map((tier, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-gray-900/70 border border-gray-800 hover:border-indigo-500/50 flex flex-col md:flex-row items-center gap-4 transition-all"
                >
                  <div className="w-full md:w-1/3">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Tier Name</label>
                    <input
                      type="text"
                      placeholder="e.g. VIP All-Access Pass"
                      value={tier.name}
                      onChange={(e) => handleTierChange(index, "name", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-gray-900 border border-gray-700/80 text-white text-sm font-semibold focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="w-full md:w-1/4">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Tier Type</label>
                    <select
                      value={tier.tierType}
                      onChange={(e) => handleTierChange(index, "tierType", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border border-gray-700/80 text-white text-sm font-medium focus:outline-none focus:border-indigo-500"
                    >
                      <option value="EARLY_BIRD">Early Bird Pass</option>
                      <option value="GENERAL_ADMISSION">General Admission</option>
                      <option value="VIP">VIP Access Pass</option>
                      <option value="VIRTUAL_PASS">Virtual Stream Pass</option>
                    </select>
                  </div>

                  <div className="w-full md:w-1/5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Price (LKR)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-gray-500 text-xs font-bold">LKR</span>
                      <input
                        type="number"
                        min="0"
                        placeholder="15000"
                        value={tier.priceInLkr}
                        onChange={(e) => handleTierChange(index, "priceInLkr", parseFloat(e.target.value) || 0)}
                        className="w-full pl-11 pr-3 py-2.5 rounded-xl bg-gray-900 border border-gray-700/80 text-white text-sm font-bold focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="w-full md:w-1/5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Max Capacity</label>
                    <input
                      type="number"
                      min="1"
                      placeholder="100"
                      value={tier.capacity}
                      onChange={(e) => handleTierChange(index, "capacity", parseInt(e.target.value) || 1)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-gray-900 border border-gray-700/80 text-white text-sm font-bold focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  {ticketTiers.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTier(index)}
                      className="p-2 text-gray-500 hover:text-red-400 transition-colors self-center mt-3 md:mt-4"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-6">
              <button
                type="button"
                onClick={() => setActiveStep(2)}
                className="px-5 py-3 rounded-xl font-bold bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs"
              >
                Back: Dates
              </button>

              <button
                type="submit"
                disabled={isPending}
                className="px-8 py-4 rounded-xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-95 disabled:opacity-50 text-white shadow-xl shadow-indigo-600/35 transition-all flex items-center gap-2 text-sm glow-purple"
              >
                <Sparkles className="w-4 h-4" />
                {isPending ? "Publishing to MongoDB Atlas..." : "Publish Event & Enable Ticket Sales"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
