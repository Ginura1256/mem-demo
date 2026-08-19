"use client";

import { useState } from "react";
import Link from "next/link";
import { PlayCircle, Calendar, Star, Sparkles, Tag } from "lucide-react";

export default function VODDiscoveryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const vodEvents = [
    {
      id: "evt_392",
      title: "Global Tech Summit 2026 Keynote",
      category: "Keynote",
      date: "Jan 15, 2026",
      duration: "2h 45m",
      price: "15,000",
      originalPrice: "22,500",
      discount: "33% OFF",
      thumbnail: "bg-gradient-to-br from-indigo-100 via-indigo-50 to-indigo-200 border-indigo-200",
      pattern: "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-300/30 via-transparent to-transparent",
      iconColor: "text-indigo-600",
      rating: 4.9
    },
    {
      id: "evt_184",
      title: "React Server Components Deep Dive",
      category: "Workshop",
      date: "Nov 02, 2025",
      duration: "1h 30m",
      price: "8,500",
      originalPrice: "12,750",
      discount: "33% OFF",
      thumbnail: "bg-gradient-to-br from-emerald-100 via-emerald-50 to-emerald-200 border-emerald-200",
      pattern: "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-300/30 via-transparent to-transparent",
      iconColor: "text-emerald-600",
      rating: 4.8
    },
    {
      id: "evt_092",
      title: "Enterprise AI Adoption Strategy",
      category: "Strategy",
      date: "Oct 12, 2025",
      duration: "3h 15m",
      price: "20,000",
      originalPrice: "30,000",
      discount: "33% OFF",
      thumbnail: "bg-gradient-to-br from-orange-100 via-orange-50 to-orange-200 border-orange-200",
      pattern: "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-300/30 via-transparent to-transparent",
      iconColor: "text-orange-600",
      rating: 4.7
    },
    {
      id: "evt_055",
      title: "Scaling Next.js for Enterprise",
      category: "Masterclass",
      date: "Aug 20, 2025",
      duration: "1h 45m",
      price: "12,000",
      originalPrice: "18,000",
      discount: "33% OFF",
      thumbnail: "bg-gradient-to-br from-rose-100 via-rose-50 to-rose-200 border-rose-200",
      pattern: "bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-300/30 via-transparent to-transparent",
      iconColor: "text-rose-600",
      rating: 4.9
    }
  ];

  const categories = ["All", "Keynote", "Workshop", "Strategy", "Masterclass"];

  const filteredEvents = activeCategory === "All" 
    ? vodEvents 
    : vodEvents.filter(event => event.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 relative overflow-hidden pb-12">
      {/* Enhanced Hero Glow & Pattern */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-emerald-100/60 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-10 pt-10">
        
        {/* Hero Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-black uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3 h-3 text-emerald-600" /> VOD Library
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">On-Demand Library</h1>
          <p className="text-slate-600 max-w-2xl text-base font-medium leading-relaxed">
            Missed a flagship event? Purchase lifetime VOD passes to past keynotes and sessions to catch up on the industry's most important discussions.
          </p>
        </div>

        {/* Filter / Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shadow-sm border ${
                activeCategory === category
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300"
              }`}
            >
              {category === "All" ? "All Recordings" : `${category}s`}
            </button>
          ))}
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <Link href={`/attendee/events/${event.id}`} key={event.id} className="group block h-full">
              {/* Card Container */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1 h-full flex flex-col overflow-hidden">
                
                {/* Thumbnail Area */}
                <div className={`aspect-video ${event.thumbnail} border-b relative overflow-hidden flex items-center justify-center p-4`}>
                  {/* Subtle abstract pattern inside thumbnail */}
                  <div className={`absolute inset-0 ${event.pattern}`} />
                  
                  {/* Category Tag (Top Left) */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-slate-800 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider shadow-sm border border-slate-200/50 flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {event.category}
                  </div>
                  
                  {/* Duration Badge (Bottom Right) */}
                  <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-sm text-white px-2 py-1 rounded text-[10px] font-bold font-mono shadow-sm">
                    {event.duration}
                  </div>

                  {/* Play Button */}
                  <PlayCircle className={`w-14 h-14 ${event.iconColor} opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 z-10 drop-shadow-sm`} />
                </div>
                
                {/* Card Content Body */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Metadata Row */}
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 font-bold mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {event.date}</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {event.rating}</span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-4 leading-tight">
                    {event.title}
                  </h3>
                  
                  {/* Spacer to push pricing to bottom */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-end justify-between">
                    <div>
                      {/* Original Price & Discount */}
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[11px] text-slate-400 font-bold line-through">{event.originalPrice} LKR</span>
                        <span className="text-[10px] font-black text-red-600 bg-red-50 px-1.5 py-0.5 rounded border border-red-100 tracking-wide">{event.discount}</span>
                      </div>
                      {/* Current Price */}
                      <div className="text-emerald-700 font-black text-xl leading-none">
                        {event.price} <span className="text-xs font-bold text-emerald-700/70 uppercase">LKR</span>
                      </div>
                    </div>
                  </div>
                </div>
                
              </div>
            </Link>
          ))}
          
          {filteredEvents.length === 0 && (
             <div className="col-span-full py-12 text-center border-2 border-dashed border-slate-200 rounded-3xl">
                <p className="text-slate-500 font-medium">No recordings found for this category.</p>
             </div>
          )}
        </div>

      </main>
    </div>
  );
}
