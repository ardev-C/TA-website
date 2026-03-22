"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const PLATINUM_SPONSORS = [
  { name: "TITAN TIRES", desc: "Tire Tech & Rubber Compound" },
  { name: "KINETIC ENERGY", desc: "Battery Systems & Inverters" },
];

const GOLD_SPONSORS = [
  "NEXUS_FORGE",
  "PRECISION_GEAR",
  "QUANTUM_LUBES",
  "VERTEX_TOOLS",
  "SIGNAL_X",
  "OMEGA_WIRING",
  "FLOW_DYNAMICS",
  "STARK_STEEL"
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function SponsorsPage() {
  return (
    <div className="pt-20 bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-surface-container-lowest border-b border-primary/20">
        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-t from-[#08100f] via-transparent to-transparent z-10"></div>
          {/* Custom generic hero-mesh background */}
          <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_2px_2px,rgba(11,234,224,0.05)_1px,transparent_0)] bg-[length:40px_40px]"></div>
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 filter grayscale brightness-50 contrast-125"
          >
            <source src="/videos/LandingPageVideo.mp4" type="video/mp4" />
          </video>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center mt-12">
          <motion.div 
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8 }}
            variants={fadeIn}
            className="mb-8 border border-primary/30 p-4 bg-[#08100f]/80 backdrop-blur-sm"
          >
            <Image 
              src="/images/logo.png" 
              alt="Team Arion Racing Logo" 
              width={96} 
              height={96} 
              className="h-16 md:h-24 w-auto object-contain" 
            />
          </motion.div>
          
          <motion.h1 
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.2 }}
            variants={fadeIn}
            className="font-display font-black text-5xl md:text-8xl uppercase tracking-tighter leading-none text-white mb-4 [text-shadow:0_0_15px_rgba(11,234,224,0.4)]"
          >
            FUELING THE <span className="text-primary block mt-2">FUTURE <span className="text-white">OF SPEED</span></span>
          </motion.h1>
          
          <motion.p 
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8, delay: 0.4 }}
            variants={fadeIn}
            className="font-body text-white/50 max-w-2xl text-lg md:text-xl font-light uppercase tracking-widest"
          >
            Precision, Performance, and the Partners who make it possible.
          </motion.p>
        </div>
      </section>

      {/* Sponsor Grid */}
      <section className="py-24 container mx-auto px-6 max-w-[1920px]">
        {/* Title Sponsor */}
        <div className="mb-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeIn}
            className="flex items-center gap-4 mb-8"
          >
            <span className="h-[1px] w-12 bg-primary"></span>
            <h2 className="font-display font-bold text-xs tracking-[0.3em] text-primary uppercase">Title Sponsor</h2>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            variants={fadeIn}
            className="group relative bg-[#192120] border border-primary p-12 md:p-20 overflow-hidden transition-all duration-300 hover:bg-[#242c2b]"
          >
            <div className="absolute top-0 right-0 p-4 font-body text-[10px] text-primary/40 tracking-widest uppercase">Precision Tier 01</div>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-white group-hover:text-primary transition-colors">AERODYNAMICS CORP</h3>
                <p className="mt-6 text-white/50 font-body max-w-md uppercase text-sm tracking-wider leading-relaxed">
                  Pioneering computational fluid dynamics and advanced composite solutions for high-performance track testing.
                </p>
              </div>
              <div className="w-full md:w-1/3 aspect-video bg-[#08100f] border border-outline-variant/30 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500">
                <div className="text-primary font-display text-2xl font-bold tracking-tighter italic">LOGO_AERO_CORP</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Platinum Sponsors */}
        <div className="mb-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeIn}
            className="flex items-center gap-4 mb-8"
          >
            <span className="h-[1px] w-12 bg-white/40"></span>
            <h2 className="font-display font-bold text-xs tracking-[0.3em] text-white/50 uppercase">Platinum Sponsors</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATINUM_SPONSORS.map((sponsor, i) => (
              <motion.div 
                key={sponsor.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border border-outline-variant/50 bg-[#151d1c] p-10 hover:border-primary/50 transition-all duration-300"
              >
                <div className="h-32 flex items-center justify-center mb-8 grayscale group-hover:grayscale-0 transition-all">
                  <div className="font-display text-3xl md:text-4xl font-black tracking-tighter text-white/40 group-hover:text-white transition-colors">{sponsor.name}</div>
                </div>
                <div className="border-t border-outline-variant/20 pt-6">
                  <span className="font-body text-[10px] text-white/40 tracking-widest uppercase">{sponsor.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Gold Sponsors */}
        <div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeIn}
            className="flex items-center gap-4 mb-8"
          >
            <span className="h-[1px] w-12 bg-outline-variant"></span>
            <h2 className="font-display font-bold text-xs tracking-[0.3em] text-white/40 uppercase">Gold Sponsors</h2>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GOLD_SPONSORS.map((sponsor, i) => (
              <motion.div 
                key={sponsor}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="h-32 border border-outline-variant/30 flex items-center justify-center hover:bg-[#2e3635]/30 transition-colors grayscale hover:grayscale-0 opacity-60 hover:opacity-100 cursor-crosshair group"
              >
                <span className="font-display font-bold text-xs md:text-sm tracking-tighter uppercase group-hover:text-primary transition-colors text-white/50">{sponsor}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA Section */}
      <section className="py-32 bg-[#08100f] relative overflow-hidden border-t border-primary/20">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-30"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            variants={fadeIn}
          >
            <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter mb-6 text-white">JOIN THE FRONT ROW</h2>
            <p className="font-body text-white/50 max-w-xl mx-auto mb-12 text-sm md:text-base leading-relaxed tracking-wide">
              Partner with India's premier engineering lab and reach a global audience of innovators and racing enthusiasts. Together, we push the boundaries of mechanical possibility.
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button className="bg-primary text-[#006560] hover:bg-white hover:text-black font-display font-bold py-5 px-10 uppercase tracking-[0.1em] text-sm transition-all border border-transparent shadow-[0_0_20px_rgba(11,234,224,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                DOWNLOAD SPONSOR BROCHURE
              </button>
              <button className="border border-outline-variant text-white font-display font-bold py-5 px-10 uppercase tracking-[0.1em] text-sm hover:border-primary hover:text-primary hover:bg-primary/5 transition-all">
                GET IN TOUCH
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Technical background detail */}
        <div className="absolute bottom-4 right-4 text-[80px] md:text-[120px] font-black opacity-[0.02] font-display select-none pointer-events-none tracking-tighter">ARION_26</div>
      </section>

    </div>
  );
}
