"use client";

import { motion } from "framer-motion";

export default function BrochurePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-surface-container p-12 md:p-24 border border-ghost-border flex flex-col items-center max-w-3xl w-full relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-dim" />
        
        <span className="text-secondary font-display font-bold tracking-widest uppercase mb-4 text-xs md:text-sm">05 // Technical Specs</span>
        <h1 className="text-4xl md:text-6xl font-display font-bold text-text-high mb-6 uppercase tracking-tight">Full Telemetry</h1>
        <p className="text-text-muted text-lg mb-12 max-w-lg">
          Download our comprehensive engineering brochure detailing our powertrain design, chassis tolerances, and aerodynamic simulations.
        </p>
        
        <button className="bg-transparent text-primary border border-primary font-bold px-12 py-5 uppercase tracking-widest hover:bg-primary/10 transition-all">
          Initiate Download [PDF]
        </button>
      </motion.div>
    </div>
  );
}
