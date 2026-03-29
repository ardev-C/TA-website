"use client";

import { motion } from "framer-motion";

interface Props {
  tag: string;
  title: string;
  description: string;
  type?: "tech" | "sponsor";
  stats?: { label: string; value: string }[];
  file: string;
}

export default function BrochureCard({
  tag,
  title,
  description,
  stats,
  file,
  type = "tech",
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="group relative h-[500px] bg-[#131313]/60 backdrop-blur-xl border border-cyan-400/20 p-8 flex flex-col justify-between overflow-hidden"
    >
      {/* 🔷 BACKGROUND GRID */}
      <div className="absolute inset-0 opacity-20 pointer-events-none 
        bg-[linear-gradient(to_right,#00ffff10_1px,transparent_1px),
             linear-gradient(to_bottom,#00ffff10_1px,transparent_1px)]
        bg-[size:40px_40px]" />

      {/* 🔷 LASER LINES (only for tech card) */}
      {type === "tech" && (
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(0,255,255,0.3) 21px)",
          }}
        />
      )}

      {/* 🔷 TOP */}
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-12">
          <span className="text-[10px] text-cyan-400 font-bold tracking-[0.3em] px-3 py-1 border border-cyan-400/30 uppercase">
            {tag}
          </span>

          <span className="text-cyan-400/40 text-3xl">
            {type === "tech" ? "📊" : "🏆"}
          </span>
        </div>

        <h2 className="text-5xl font-black uppercase tracking-tight leading-tight mb-6 text-white">
          {title}
        </h2>

        <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* 🔷 BOTTOM */}
      <div className="relative z-10 mt-auto">

        {/* TECH CARD EXTRA */}
        {type === "tech" && (
          <div className="flex items-center gap-4 mb-6">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full border border-cyan-400/50 bg-black" />
              <div className="w-8 h-8 rounded-full border border-cyan-400/50 bg-black" />
            </div>
            <span className="text-xs text-gray-500 tracking-widest">
              LAST UPDATED: 24H AGO
            </span>
          </div>
        )}

        {/* SPONSOR STATS */}
        {type === "sponsor" && stats && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map((stat, i) => (
              <div key={i} className="border-l border-cyan-400/30 pl-4">
                <div className="text-[10px] text-cyan-400 uppercase">
                  {stat.label}
                </div>
                <div className="text-xl font-bold text-white">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* BUTTON */}
        <button className="relative w-full py-4 border border-cyan-400 bg-cyan-400/5 group-hover:bg-cyan-400/20 transition-all overflow-hidden flex items-center justify-center gap-3">
          
          {/* SCAN LINE */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400 shadow-[0_0_15px_#00ffff] opacity-0 group-hover:opacity-100 animate-[pulse_2s_infinite]" />

          <span className="text-cyan-400">⬇</span>

          <span className="font-bold tracking-widest text-sm uppercase text-cyan-400">
            DOWNLOAD PDF
          </span>
        </button>
      </div>
    </motion.div>
  );
}