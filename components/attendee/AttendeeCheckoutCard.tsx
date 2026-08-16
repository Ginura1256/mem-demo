"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Ticket, Zap } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface TierOption {
  id: string;
  name: string;
  priceInCents: number;
  capacity: number;
  soldCount: number;
  description: string;
  popular?: boolean;
}

const DEMO_TIERS: TierOption[] = [
  {
    id: "tier_eb",
    name: "Early Bird Pass",
    priceInCents: 490000,
    capacity: 100,
    soldCount: 88,
    description: "Full access to keynotes, virtual networking lounges, and stream recordings.",
    popular: false,
  },
  {
    id: "tier_vip",
    name: "VIP All-Access Pass",
    priceInCents: 1490000,
    capacity: 50,
    soldCount: 42,
    description: "Includes backstage Q&A speaker sessions, VIP virtual room, and exclusive slides.",
    popular: true,
  },
];

export function AttendeeCheckoutCard() {
  const router = useRouter();
  const [selectedTierId, setSelectedTierId] = useState<string>("tier_vip");
  const [isLoading, setIsLoading] = useState(false);

  const selectedTier = DEMO_TIERS.find((t) => t.id === selectedTierId) || DEMO_TIERS[0];

  const handleStripeCheckout = async () => {
    setIsLoading(true);
    // Simulate Stripe Connect Checkout Redirect to live stream room & confirmed ticket pass
    setTimeout(() => {
      router.push("/attendee/events/evt_123?checkout=success");
    }, 600);
  };

  return (
    <div className="glass-panel p-8 rounded-2xl border border-gray-800 max-w-xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-gray-800 pb-4">
        <div>
          <h3 className="text-2xl font-extrabold text-white">Select Ticket Tier</h3>
          <p className="text-gray-400 text-xs mt-1">Instant registration powered by Stripe Connect (LKR)</p>
        </div>
        <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
          <Ticket className="w-6 h-6" />
        </div>
      </div>

      {/* Tiers List */}
      <div className="space-y-4">
        {DEMO_TIERS.map((tier) => {
          const remaining = tier.capacity - tier.soldCount;
          const isSelected = tier.id === selectedTierId;

          return (
            <div
              key={tier.id}
              onClick={() => setSelectedTierId(tier.id)}
              className={`p-5 rounded-xl border cursor-pointer transition-all ${
                isSelected
                  ? "bg-indigo-950/40 border-indigo-500 shadow-lg shadow-indigo-500/10"
                  : "bg-gray-900/40 border-gray-800 hover:border-gray-700"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-base">{tier.name}</h4>
                    {tier.popular && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1 font-light">{tier.description}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-extrabold text-white">{formatCurrency(tier.priceInCents)}</div>
                  <div className="text-[11px] font-medium text-indigo-400 mt-0.5">
                    {remaining} seats left
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Guarantee & Checkout Button */}
      <div className="pt-2 space-y-4">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> 256-bit Encrypted Checkout
          </span>
          <span className="flex items-center gap-1.5 font-semibold text-gray-300">
            <Zap className="w-3.5 h-3.5 text-indigo-400" /> Instant QR Code Issuance
          </span>
        </div>

        <button
          onClick={handleStripeCheckout}
          disabled={isLoading}
          className="w-full py-4 rounded-xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 text-base"
        >
          {isLoading ? "Connecting to Stripe..." : `Purchase via Stripe • ${formatCurrency(selectedTier.priceInCents)}`}
        </button>
      </div>
    </div>
  );
}
