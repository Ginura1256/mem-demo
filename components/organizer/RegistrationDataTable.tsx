"use client";

import { useState } from "react";
import { Search, Filter, QrCode, CheckCircle2, Clock } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface RegistrationRecord {
  id: string;
  attendeeName: string;
  attendeeEmail: string;
  ticketTier: string;
  grossAmountLkr: number;
  platformFeeLkr: number;
  status: "CHECKED_IN" | "CONFIRMED";
  qrPayload: string;
  createdAt: string;
}

const MOCK_REGISTRATIONS: RegistrationRecord[] = [
  {
    id: "reg_01",
    attendeeName: "Sarah Jenkins",
    attendeeEmail: "sarah.j@acme-corp.com",
    ticketTier: "VIP Access Pass",
    grossAmountLkr: 14900,
    platformFeeLkr: 521.5,
    status: "CHECKED_IN",
    qrPayload: "EVT-VIP-9821-X",
    createdAt: "2026-08-16 10:14 AM",
  },
  {
    id: "reg_02",
    attendeeName: "Marcus Vance",
    attendeeEmail: "marcus@cloudscale.io",
    ticketTier: "Early Bird Pass",
    grossAmountLkr: 4900,
    platformFeeLkr: 171.5,
    status: "CONFIRMED",
    qrPayload: "EVT-EBD-4410-Z",
    createdAt: "2026-08-16 11:45 AM",
  },
  {
    id: "reg_03",
    attendeeName: "Elena Rostova",
    attendeeEmail: "elena@horizon-tech.org",
    ticketTier: "General Admission",
    grossAmountLkr: 9900,
    platformFeeLkr: 346.5,
    status: "CONFIRMED",
    qrPayload: "EVT-GEN-7732-A",
    createdAt: "2026-08-16 01:20 PM",
  },
];

export function RegistrationDataTable() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = MOCK_REGISTRATIONS.filter(
    (reg) =>
      reg.attendeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.attendeeEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.ticketTier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-panel rounded-3xl border border-slate-200 p-6 space-y-6 shadow-xl">
      {/* Table Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Recent Ticket Registrations</h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Real-time settlement log and encrypted QR check-ins in Sri Lankan Rupees (LKR)
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Filter attendees or tiers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <button className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 hover:bg-slate-200 transition-colors">
            <Filter className="w-3.5 h-3.5" /> Filter
          </button>
        </div>
      </div>

      {/* Table Data */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[10px] font-bold bg-slate-50/80">
              <th className="py-3 px-4">Attendee</th>
              <th className="py-3 px-4">Ticket Tier</th>
              <th className="py-3 px-4">Gross Amount</th>
              <th className="py-3 px-4">Platform Fee</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">QR Code</th>
              <th className="py-3 px-4">Purchased</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((reg) => (
              <tr key={reg.id} className="hover:bg-emerald-50/40 transition-colors">
                <td className="py-4 px-4">
                  <div className="font-bold text-slate-900">{reg.attendeeName}</div>
                  <div className="text-[11px] text-slate-500 font-mono">{reg.attendeeEmail}</div>
                </td>

                <td className="py-4 px-4 font-bold text-slate-800">{reg.ticketTier}</td>

                <td className="py-4 px-4 font-mono font-bold text-slate-900">
                  {formatCurrency(reg.grossAmountLkr * 100)}
                </td>

                <td className="py-4 px-4 font-mono text-slate-500 text-[11px]">
                  {formatCurrency(reg.platformFeeLkr * 100)}
                </td>

                <td className="py-4 px-4">
                  {reg.status === "CHECKED_IN" ? (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Checked In
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-blue-100 text-blue-800 border border-blue-200 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-blue-600" /> Confirmed
                    </span>
                  )}
                </td>

                <td className="py-4 px-4 font-mono text-emerald-700 font-bold text-[11px] flex items-center gap-1.5">
                  <QrCode className="w-3.5 h-3.5 text-emerald-600" /> {reg.qrPayload}
                </td>

                <td className="py-4 px-4 text-slate-500 font-mono text-[11px]">{reg.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
