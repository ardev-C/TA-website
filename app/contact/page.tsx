"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-[calc(100vh-80px)]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-secondary font-display font-bold tracking-widest uppercase mb-4 text-xs inline-block">04 // Comm-Link</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-text-high mb-8 uppercase leading-none">Contact Us</h1>
          <p className="text-text-muted text-lg max-w-md mb-12">
            Interested in sponsoring Team Arion, joining the squad, or just want to talk engineering? Send us a transmission.
          </p>

          <div className="space-y-6">
            <div>
              <h3 className="font-display font-bold text-primary tracking-widest uppercase text-sm mb-2">Our Workshop</h3>
              <p className="text-text-muted">First Year Block<br />Nitte Meenakshi Institute of Technology<br />Yelahanka, Bangalore 560064</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-primary tracking-widest uppercase text-sm mb-2">Email</h3>
              <p className="text-text-muted text-lg">arion.racing@nmit.ac.in</p>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-surface-container p-8 border border-ghost-border flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest text-text-muted">Full Name</label>
            <input type="text" className="bg-background border-b border-ghost-border p-3 text-text-high focus:outline-none focus:border-primary transition-colors" placeholder="ENTER NAME" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest text-text-muted">Email Address</label>
            <input type="email" className="bg-background border-b border-ghost-border p-3 text-text-high focus:outline-none focus:border-primary transition-colors" placeholder="ENTER EMAIL" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-widest text-text-muted">Message</label>
            <textarea rows={4} className="bg-background border-b border-ghost-border p-3 text-text-high focus:outline-none focus:border-primary transition-colors resize-none" placeholder="ENTER TRANSMISSION"></textarea>
          </div>
          <button type="button" className="mt-4 bg-primary text-background font-bold tracking-widest uppercase py-4 hover:brightness-110 transition-all border border-primary">
            Send Transmission
          </button>
        </motion.form>
      </div>
    </div>
  );
}
