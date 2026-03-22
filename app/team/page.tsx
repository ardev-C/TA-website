"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const DEPARTMENTS = [
  "CHASSIS",
  "ELECTRICALS & ELECTRONICS",
  "AERODYNAMICS",
  "POWERTRAIN",
  "VEHICLE DYNAMICS",
  "BUSINESS & MANAGEMENT",
  "MEDIA & MARKETING"
];

const ADVISORY_BOARD = [
  { name: "DR. MARCUS THORNE", role: "PRINCIPAL ADVISOR", image: "/images/mentor-1.png" },
  { name: "ELENA RODRIGUEZ", role: "AERODYNAMICS LEAD", image: "/images/mentor-2.png" },
  { name: "JAMES CHEN", role: "POWERTRAIN SYSTEMS", image: "/images/mentor-3.png" },
  { name: "SARAH JENKINS", role: "TECHNICAL DIRECTOR", image: "/images/mentor-4.png" }
];

const MEMBERS = [
  { name: "ALEX VANCE", role: "DEPT HEAD", desc: "Specialist in carbon-fiber monocoque construction and structural analysis.", dots: ["primary", "outline", "outline"] },
  { name: "MIA SOROKIN", role: "SENIOR ENGINEER", desc: "Focusing on high-performance electric drivetrain optimization.", dots: ["primary", "primary", "outline"] },
  { name: "TOM RIKER", role: "ENGINEER", desc: "Kinematics specialist working on active suspension geometries.", dots: ["primary", "outline", "outline"] },
  { name: "LISA PARK", role: "ENGINEER", desc: "Developing lightweight CNC components for unsprung mass reduction.", dots: ["primary", "outline", "outline"] },
  { name: "KEVIN LOU", role: "JUNIOR ENGINEER", desc: "Materials testing and composite curing specialist.", dots: ["primary", "outline", "outline"] },
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function TeamPage() {
  const [activeTab, setActiveTab] = useState(DEPARTMENTS[0]);

  return (
    <div className="pt-20 bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen">

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden border-b border-primary/20 bg-surface">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-surface/80 to-surface z-10"></div>
          <div className="absolute inset-0 w-full h-full bg-[#1c1b1b] opacity-40 blur-sm scale-105 z-0" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
          >
            <source src="/videos/LandingPageVideo.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-6 mt-16">
          <motion.div
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.8 }}
            variants={fadeIn}
            className="flex flex-col items-center"
          >
            <span className="font-body text-[0.6875rem] uppercase tracking-[0.3em] text-primary mb-6 font-bold">Precision Engineering Excellence</span>
            <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-8 text-white">
              ENGINEERS <br /> OF SPEED
            </h1>
            <div className="w-32 h-1 bg-primary"></div>
          </motion.div>
        </div>
      </section>

      {/* Advisory Board / Leadership Section */}
      <section className="py-24 px-8 md:px-24 bg-surface-container-lowest border-b border-outline-variant/20">
        <div className="max-w-[1920px] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            variants={fadeIn}
            className="flex justify-between items-end mb-16"
          >
            <div className="space-y-4">
              <span className="font-body text-primary tracking-[0.2em] text-[0.6875rem] font-bold">GUIDANCE & STRATEGY</span>
              <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tight text-white">ADVISORY BOARD</h2>
            </div>
            <div className="hidden md:block h-[1px] flex-1 bg-outline-variant/20 mx-12 mb-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVISORY_BOARD.map((advisor, i) => (
              <motion.div
                key={advisor.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-[#1c1b1b] border border-outline-variant/20 overflow-hidden"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#2a2a2a] relative">
                  <Image
                    src={advisor.image}
                    alt={advisor.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className="p-8 border-t border-outline-variant/20">
                  <h3 className="font-display text-xl font-black uppercase text-white tracking-tight">{advisor.name}</h3>
                  <p className="font-body text-[0.6875rem] text-primary tracking-widest mt-2 font-bold">{advisor.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-24 px-8 md:px-24 bg-surface">
        <div className="max-w-[1920px] mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeIn}
            className="mb-16"
          >
            <span className="font-body text-primary tracking-[0.2em] text-[0.6875rem] font-bold block mb-4">ORGANIZATIONAL STRUCTURE</span>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tight text-white">DEPARTMENTS</h2>
          </motion.div>

          {/* Department Tabs */}
          <div className="flex overflow-x-auto border-b border-outline-variant/20 mb-12 gap-10 no-scrollbar">
            {DEPARTMENTS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-display font-bold uppercase tracking-widest text-sm pb-4 whitespace-nowrap transition-all ${activeTab === tab
                  ? "text-primary border-b-2 border-primary"
                  : "text-white/40 hover:text-white"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-outline-variant/20 border border-outline-variant/20">
            {MEMBERS.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-[#1c1b1b] p-10 border border-outline-variant/5 hover:bg-[#201f1f] transition-colors"
              >
                <span className="font-body text-primary text-[0.6rem] font-bold tracking-widest uppercase block mb-3">{member.role}</span>
                <h4 className="font-display text-2xl font-black uppercase text-white tracking-tight">{member.name}</h4>
                <p className="font-body text-white/50 text-sm mt-4 min-h-[40px] leading-relaxed">{member.desc}</p>

                <div className="mt-8 flex gap-3">
                  {member.dots.map((dot, idx) => (
                    <div
                      key={idx}
                      className={`w-2 h-2 ${dot === "primary" ? "bg-primary" : "bg-outline-variant/40"}`}
                    />
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Join Unit CTA Card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-[#1c1b1b] p-10 border border-outline-variant/5 flex items-center justify-center group cursor-pointer hover:bg-primary/5 transition-all min-h-[260px]"
            >
              <div className="text-center">
                <span className="material-symbols-outlined text-primary mb-4 text-4xl group-hover:scale-110 transition-transform">add_circle</span>
                <p className="font-body text-[0.6875rem] font-bold text-white/70 uppercase tracking-[0.2em] group-hover:text-primary transition-colors">JOIN THIS UNIT</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-8 flex justify-center items-center relative overflow-hidden bg-[#0E0E0E] border-t border-primary/20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50"></div>
        </div>

        <div className="relative z-10 text-center max-w-3xl">
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none text-white">
            READY TO PUSH THE <span className="text-primary block mt-2">LIMIT?</span>
          </h2>
          <p className="font-body text-white/50 mb-16 uppercase tracking-[0.2em] text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            We are always looking for the next generation of engineers, designers, and visionaries.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-primary hover:bg-white text-on-primary-container hover:text-[#0E0E0E] px-12 py-5 font-display font-bold uppercase tracking-[0.2em] text-sm transition-all active:scale-95 shadow-[0_0_20px_rgba(255,180,171,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
              JOIN THE LAB
            </button>
            <button className="border border-outline-variant/40 hover:border-primary text-white hover:text-primary px-12 py-5 font-display font-bold uppercase tracking-[0.2em] text-sm transition-all active:scale-95 bg-white/5 hover:bg-white/10">
              VIEW ROLES
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
