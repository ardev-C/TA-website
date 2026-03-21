"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-7xl mx-auto flex flex-col items-start relative z-10"
      >
        <span className="text-secondary font-display font-bold tracking-widest uppercase mb-4 text-xs md:text-sm">System Ready //</span>
        <h1 className="text-6xl md:text-8xl font-display font-bold text-text-high tracking-tight leading-[0.9] mb-8 max-w-5xl">
          KINETIC <span className="text-primary">PRECISION.</span>
          <br /> ENGINEERED.
        </h1>
        <p className="text-text-muted text-lg max-w-xl mb-12 leading-relaxed">
          Experience the high-stakes, high-precision world of Formula Student racing. Our electric powertrain delivers uncompromised performance built on exact tolerances.
        </p>
        
        <div className="flex flex-wrap gap-6">
          <Link href="/brochure" className="bg-primary text-background font-bold px-8 py-4 uppercase tracking-widest hover:brightness-110 transition-all border border-primary text-sm flex items-center justify-center">
            View Brochure
          </Link>
          <Link href="/team" className="bg-transparent text-primary border border-ghost-border font-bold px-8 py-4 uppercase tracking-widest hover:border-primary transition-all text-sm flex items-center justify-center">
            Meet The Machine
          </Link>
        </div>
      </motion.div>
      
      {/* Decorative background element to simulate mechanical depth */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-[150%] bg-surface-container/30 -skew-x-12 -z-10 border-l border-ghost-border hidden lg:block" />
    </div>
  );
}
