"use client";

import { SPONSORS } from "@/lib/data/mockData";
import { motion } from "framer-motion";

export default function SponsorsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-secondary font-display font-bold tracking-widest uppercase mb-4 text-xs inline-block">02 // Partners</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-text-high mb-16 uppercase leading-none">Sponsors</h1>
      </motion.div>

      <div className="flex flex-col gap-12">
        <div className="space-y-6">
          <h2 className="text-primary font-display font-bold text-2xl tracking-widest uppercase">Platinum Tier</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SPONSORS.filter(s => s.tier === "Platinum").map(sponsor => (
              <div key={sponsor.id} className="bg-surface-container py-12 px-8 border border-ghost-border flex items-center justify-center">
                <span className="text-2xl font-bold font-display tracking-widest text-text-muted">{sponsor.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-text-high font-display font-bold text-2xl tracking-widest uppercase">Performance Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SPONSORS.filter(s => s.tier !== "Platinum").map(sponsor => (
              <div key={sponsor.id} className="bg-surface py-8 px-6 border border-ghost-border flex items-center justify-center">
                <span className="text-lg font-bold font-display tracking-wider text-text-muted">{sponsor.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
