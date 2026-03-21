"use client";

import { TEAM_MEMBERS } from "@/lib/data/mockData";
import { motion } from "framer-motion";

export default function TeamPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-secondary font-display font-bold tracking-widest uppercase mb-4 text-xs inline-block">01 // The Team</span>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-text-high mb-16 uppercase leading-none">The Architects</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TEAM_MEMBERS.map((member, index) => (
          <motion.div 
            key={member.id} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-surface hover:bg-surface-container p-8 border border-ghost-border transition-colors relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-primary transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
            <h3 className="font-display font-bold text-2xl text-text-high mb-2 tracking-wide">{member.name}</h3>
            <p className="text-primary font-mono text-sm uppercase tracking-widest">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
